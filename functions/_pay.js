// 网页直付模块（爱发电 Webhook + query-order 主动反查与漏单兜底）。
// 未在 Cloudflare Pages 环境变量配置 PAY_PROVIDER=afdian + AFDIAN_USER_ID + AFDIAN_TOKEN + AFDIAN_PLANS 时，
// 前端自动隐藏直付入口，不影响现有闲鱼购买流程。配置说明见 docs/WEB_PAY_SETUP.md。
import { canEarnReferralReward, newReferralCode } from "./_referrals.js";
import { bump, chinaDay, normalizeSource } from "./api/_stats.js";
import { clientIp } from "./_client-ip.js";

const HASH_PREFIX = "sha256:";
const OWNER_COOKIE_NAME = "elx_pay_owner";
const OWNER_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
const QUERY_FALLBACK_INTERVAL_MS = 15_000;
const AFDIAN_QUERY_URL = "https://afdian.com/api/open/query-order";
const AFDIAN_CREATE_URL = "https://afdian.com/order/create";
// 请求 SKU 保持兼容。内部订单档位区分改版前已创建的 30 天订单与新订单。
const X4M_TRIAL_ORDER_SKU = "xiaosimen_trial_7d";

export const SKU_CONFIG = {
  // 考证题库（tinawin.cc.cd）
  accounting_trial: {
    site: "accounting", scope: "full", amountCents: 1990, durationDays: 30, maxDevices: 2,
    kind: "new", title: "爱丽克丝考证题库 · 30天体验月卡",
  },
  accounting_full: {
    site: "accounting", scope: "full", amountCents: 5990, durationDays: null, maxDevices: null,
    kind: "new", title: "爱丽克丝考证题库 · 永久完整版",
  },
  accounting_share: {
    site: "accounting", scope: "full", amountCents: 4990, durationDays: null, maxDevices: null,
    kind: "new", requiresShare: true, title: "爱丽克丝考证题库 · 永久完整版（分享价）",
  },
  accounting_upgrade: {
    site: "accounting", scope: "full", amountCents: 4000, durationDays: null, maxDevices: null,
    kind: "upgrade", title: "爱丽克丝考证题库 · 月卡补差价升永久（原价）",
  },
  accounting_upgrade_share: {
    site: "accounting", scope: "full", amountCents: 3000, durationDays: null, maxDevices: null,
    kind: "upgrade", requiresShare: true, title: "爱丽克丝考证题库 · 月卡补差价升永久（分享价）",
  },

  // 中考题库（x4m.cc.cd）
  xiaosimen_trial: {
    site: "xiaosimen", scope: "xiaosimen", amountCents: 1990, durationDays: 7, maxDevices: 2,
    kind: "new", title: "爱丽克丝中考题库 · 7 天体验卡",
  },
  xiaosimen_full: {
    site: "xiaosimen", scope: "xiaosimen", amountCents: 9990, durationDays: null, maxDevices: null,
    kind: "new", title: "爱丽克丝中考题库 · 永久完整版",
  },
  xiaosimen_share: {
    site: "xiaosimen", scope: "xiaosimen", amountCents: 7990, durationDays: null, maxDevices: null,
    kind: "new", requiresShare: true, title: "爱丽克丝中考题库 · 永久完整版（分享价）",
  },
  xiaosimen_upgrade: {
    site: "xiaosimen", scope: "xiaosimen", amountCents: 8000, durationDays: null, maxDevices: null,
    kind: "upgrade", title: "爱丽克丝中考题库 · 体验卡补差价升永久（原价）",
  },
  xiaosimen_upgrade_share: {
    site: "xiaosimen", scope: "xiaosimen", amountCents: 6000, durationDays: null, maxDevices: null,
    kind: "upgrade", requiresShare: true, title: "爱丽克丝中考题库 · 体验卡补差价升永久（分享价）",
  },

  // 双题库套餐（两站均可购买）
  bundle: {
    site: "any", scope: "bundle", amountCents: 13980, durationDays: null, maxDevices: null,
    kind: "new", title: "爱丽克丝双题库套餐（中考 + 考证永久）",
  },
};

const SITE_PRICES = {
  accounting: { trial: 19.9, full: 59.9, share: 49.9, bundle: 139.8, upgrade: 40, upgradeShare: 30 },
  xiaosimen: { trial: 19.9, full: 99.9, share: 79.9, bundle: 139.8, upgrade: 80, upgradeShare: 60 },
};

const CODE_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const initializedDbs = new WeakSet();

function json(data, status = 200, extraHeaders = null) {
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  if (extraHeaders) {
    for (const [k, v] of Object.entries(extraHeaders)) {
      if (v) headers.append(k, v);
    }
  }
  return new Response(JSON.stringify(data), { status, headers });
}

async function sha256Hex(value) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(value)));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

async function hashAccessCode(value) {
  return HASH_PREFIX + (await sha256Hex(value));
}

function randomChars(len) {
  const bytes = crypto.getRandomValues(new Uint8Array(len));
  return Array.from(bytes, (b) => CODE_CHARS[b % CODE_CHARS.length]).join("");
}

function randomNumericCode(length = 10) {
  let code = "";
  while (code.length < length) {
    const bytes = new Uint8Array(length * 2);
    crypto.getRandomValues(bytes);
    for (const byte of bytes) {
      if (byte < 250 && code.length < length) code += String(byte % 10);
    }
  }
  return code;
}

function createOwnerToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  const binary = String.fromCharCode(...bytes);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function readCookies(header, name) {
  const prefix = name + "=";
  return String(header || "")
    .split(/[;,]/)
    .map((part) => part.trim())
    .filter((part) => part.startsWith(prefix))
    .map((part) => part.slice(prefix.length))
    .filter(Boolean);
}

function buildOwnerCookie(token, request) {
  const isHttps = (() => {
    try { return new URL(request.url).protocol === "https:"; } catch { return true; }
  })();
  return `${OWNER_COOKIE_NAME}=${token}; Path=/; Max-Age=${OWNER_COOKIE_MAX_AGE}; HttpOnly;${isHttps ? " Secure;" : ""} SameSite=Lax`;
}

export function parseAfdianPlans(env) {
  const raw = String(env?.AFDIAN_PLANS || "").trim();
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const out = {};
    for (const [k, v] of Object.entries(parsed)) {
      const key = String(k).trim();
      const val = String(v || "").trim();
      if (/^\d+$/.test(key) && val) out[key] = val;
    }
    return out;
  } catch {
    return {};
  }
}

function hasAfdianApi(env) {
  const p = String(env?.PAY_PROVIDER || "").trim().toLowerCase();
  return p === "afdian" && Boolean(String(env?.AFDIAN_USER_ID || "").trim() && String(env?.AFDIAN_TOKEN || "").trim());
}

function activeProvider(env) {
  if (!hasAfdianApi(env)) return "";
  const plans = parseAfdianPlans(env);
  return Object.keys(plans).length > 0 ? "afdian" : "";
}

function buildAfdianPayUrl(planEntry, outTradeNo) {
  const raw = String(planEntry || "").trim();
  if (!raw) return "";
  let target;
  if (/^https:\/\//i.test(raw)) {
    target = new URL(raw);
  } else if (/^[A-Za-z0-9_-]{6,128}$/.test(raw)) {
    target = new URL(AFDIAN_CREATE_URL);
    target.searchParams.set("plan_id", raw);
  } else {
    return "";
  }
  target.searchParams.set("custom_order_id", outTradeNo);
  return target.href;
}

export async function ensurePayTable(DB) {
  if (initializedDbs.has(DB)) return;
  await DB.prepare(
    "CREATE TABLE IF NOT EXISTS pay_orders (" +
    "out_trade_no TEXT PRIMARY KEY, site TEXT NOT NULL, sku TEXT NOT NULL, provider TEXT NOT NULL, " +
    "amount_cents INTEGER NOT NULL, paid_cents INTEGER, status TEXT NOT NULL, share_code TEXT, referral_code TEXT, " +
    "source TEXT, access_code_plain TEXT, access_code_id INTEGER, upgrade_code_id INTEGER, provider_order_id TEXT, " +
    "owner_token_hash TEXT, last_query_at TEXT, created_at TEXT NOT NULL, paid_at TEXT)"
  ).run();

  const { results } = await DB.prepare("PRAGMA table_info(pay_orders)").all();
  const cols = new Set((results || []).map((r) => r.name));
  const additions = [
    ["paid_cents", "INTEGER"],
    ["upgrade_code_id", "INTEGER"],
    ["owner_token_hash", "TEXT"],
    ["last_query_at", "TEXT"],
  ];
  for (const [col, type] of additions) {
    if (!cols.has(col)) {
      try {
        await DB.prepare(`ALTER TABLE pay_orders ADD COLUMN ${col} ${type}`).run();
      } catch {
        // Concurrent isolate may have added the column first.
      }
    }
  }
  await DB.prepare(
    "CREATE TABLE IF NOT EXISTS pay_claim_failures (ip TEXT NOT NULL, failed_at TEXT NOT NULL)"
  ).run();
  await DB.prepare(
    "CREATE UNIQUE INDEX IF NOT EXISTS idx_pay_orders_provider_order_id " +
    "ON pay_orders(provider_order_id) WHERE provider_order_id IS NOT NULL AND provider_order_id <> ''"
  ).run();
  initializedDbs.add(DB);
}

export async function handlePay(context, helpers) {
  const { request, env } = context;
  const url = new URL(request.url);
  if (url.pathname === "/api/pay/config") return payConfig(env, helpers);
  if (!env.DB) return json({ ok: false, reason: "UNAVAILABLE" }, 503);
  await ensurePayTable(env.DB);
  if (url.pathname === "/api/pay/create") return payCreate(context, helpers);
  if (url.pathname === "/api/pay/status") return payStatus(context, helpers);
  if (url.pathname === "/api/pay/webhook") return payWebhook(context);
  if (url.pathname === "/api/pay/claim") return payClaim(context, helpers);
  return json({ ok: false }, 404);
}

function payConfig(env, helpers) {
  const provider = activeProvider(env);
  const plans = parseAfdianPlans(env);
  const site = helpers?.site === "accounting" ? "accounting" : "xiaosimen";
  return json({
    ok: true,
    enabled: Boolean(provider),
    provider: provider || null,
    prices: SITE_PRICES[site],
    trialDays: SKU_CONFIG[`${site}_trial`].durationDays,
    availableAmounts: provider ? Object.keys(plans).map(Number) : [],
  });
}

async function validateShareCode(DB, site, shareCode) {
  if (!shareCode || !/^[A-Z2-9]{6}$/.test(shareCode)) return null;
  const row = await DB.prepare(
    "SELECT id, unlocked_at, used_at FROM share_offers WHERE site = ? AND verify_code = ? LIMIT 1"
  ).bind(site, shareCode).first();
  if (!row || !row.unlocked_at || row.used_at) return null;
  return row;
}

async function resolveUpgradeSku(context, helpers, requestedSku, shareCode) {
  const { env } = context;
  const site = helpers.site;
  const sessionCode = typeof helpers.getCurrentSession === "function"
    ? await helpers.getCurrentSession(context)
    : null;
  if (!sessionCode) {
    return { ok: false, status: 401, reason: "TRIAL_SESSION_REQUIRED", message: "请先在本浏览器使用试用兑换码开通，再发起补差价升永久。" };
  }
  const isTrial = Boolean(sessionCode.expires_at || Number(sessionCode.duration_days) > 0);
  if (!isTrial) {
    return { ok: false, status: 409, reason: "ALREADY_PERMANENT", message: "当前兑换码已是永久完整版，无需补差价升级。" };
  }
  const alreadyUpgraded = await env.DB.prepare(
    "SELECT out_trade_no FROM pay_orders WHERE upgrade_code_id = ? AND status = 'paid' LIMIT 1"
  ).bind(sessionCode.id).first();
  if (alreadyUpgraded) {
    return { ok: false, status: 409, reason: "ALREADY_UPGRADED", message: "该试用兑换码已完成升级，刷新页面即可恢复永久版。" };
  }

  const wantsShare = requestedSku === "upgrade_share" || requestedSku.endsWith("_upgrade_share") || Boolean(shareCode);
  let validShare = null;
  if (wantsShare) {
    if (!shareCode) {
      return { ok: false, status: 400, reason: "SHARE_REQUIRED", message: "分享价补差价需要先完成 3 位朋友打开链接解锁 6 位分享验证码。" };
    }
    validShare = await validateShareCode(env.DB, site, shareCode);
    if (!validShare) {
      return { ok: false, status: 400, reason: "INVALID_SHARE", message: "分享验证码无效、未解锁或已使用。" };
    }
  }

  const skuKey = site === "accounting"
    ? (validShare ? "accounting_upgrade_share" : "accounting_upgrade")
    : (validShare ? "xiaosimen_upgrade_share" : "xiaosimen_upgrade");
  return {
    ok: true,
    skuKey,
    sku: SKU_CONFIG[skuKey],
    upgradeCodeId: sessionCode.id,
    shareCode: validShare ? shareCode : null,
  };
}

async function payCreate(context, helpers) {
  const { request, env } = context;
  if (request.method !== "POST") return json({ ok: false }, 405);
  const provider = activeProvider(env);
  if (!provider) {
    return json({ ok: false, reason: "PAY_DISABLED", message: "网页直付尚未开启，请先通过闲鱼购买。" }, 503);
  }

  const body = await request.json().catch(() => ({}));
  const requestedSku = String(body?.sku || "").trim();
  const shareCode = String(body?.shareCode || "").trim().toUpperCase();
  const source = normalizeSource(body?.source);

  let skuKey = requestedSku;
  let sku = null;
  let upgradeCodeId = null;
  let validatedShareCode = null;

  const isUpgradeRequest = requestedSku === "upgrade" || requestedSku === "upgrade_share" ||
    requestedSku === `${helpers.site}_upgrade` || requestedSku === `${helpers.site}_upgrade_share`;

  if (isUpgradeRequest) {
    const resolved = await resolveUpgradeSku(context, helpers, requestedSku, shareCode);
    if (!resolved.ok) {
      return json({ ok: false, reason: resolved.reason, message: resolved.message }, resolved.status);
    }
    skuKey = resolved.skuKey;
    sku = resolved.sku;
    upgradeCodeId = resolved.upgradeCodeId;
    validatedShareCode = resolved.shareCode;
  } else {
    sku = SKU_CONFIG[skuKey];
    if (!sku || sku.kind !== "new" || (sku.site !== "any" && sku.site !== helpers.site)) {
      return json({ ok: false, reason: "INVALID_SKU", message: "无效的商品档位。" }, 400);
    }
    if (sku.requiresShare) {
      if (!shareCode) {
        return json({ ok: false, reason: "SHARE_REQUIRED", message: "请先完成 3 位朋友打开分享链接解锁 6 位分享验证码。" }, 400);
      }
      const shareRow = await validateShareCode(env.DB, helpers.site, shareCode);
      if (!shareRow) {
        return json({ ok: false, reason: "INVALID_SHARE", message: "分享验证码无效、未解锁或已使用。" }, 400);
      }
      validatedShareCode = shareCode;
    }
  }

  const plans = parseAfdianPlans(env);
  const planEntry = plans[String(sku.amountCents)] || "";
  const prefix = helpers.site === "accounting" ? "KZ" : "X4M";
  const outTradeNo = `${prefix}${Date.now().toString(36).toUpperCase()}${randomChars(6)}`;
  const payUrl = buildAfdianPayUrl(planEntry, outTradeNo);
  if (!payUrl) {
    return json({ ok: false, reason: "MISCONFIGURED", message: "该档位直付链接尚未配置，请先通过闲鱼购买。" }, 503);
  }

  const existingOwner = readCookies(request.headers.get("Cookie") || "", OWNER_COOKIE_NAME)
    .find((t) => /^[A-Za-z0-9_-]{24,128}$/.test(t));
  const ownerToken = existingOwner || createOwnerToken();
  const ownerTokenHash = await sha256Hex(ownerToken);

  const now = new Date().toISOString();
  await env.DB.prepare(
    "INSERT INTO pay_orders (out_trade_no, site, sku, provider, amount_cents, status, share_code, referral_code, " +
    "source, upgrade_code_id, owner_token_hash, created_at) VALUES (?, ?, ?, ?, ?, 'pending', ?, NULL, ?, ?, ?, ?)"
  ).bind(
    outTradeNo, helpers.site, skuKey === "xiaosimen_trial" ? X4M_TRIAL_ORDER_SKU : skuKey, provider, sku.amountCents,
    validatedShareCode, source, upgradeCodeId, ownerTokenHash, now
  ).run();

  const statSource = (helpers.site === "xiaosimen" ? "xiaosimen-" : "") + source;
  try { await bump(env.DB, chinaDay(), statSource, "pay_create"); } catch {}

  return json({
    ok: true,
    provider,
    orderId: outTradeNo,
    sku: skuKey,
    amount: sku.amountCents / 100,
    isUpgrade: Boolean(upgradeCodeId),
    isTrial: Boolean(sku.durationDays),
    payUrl,
  }, 200, { "Set-Cookie": buildOwnerCookie(ownerToken, request) });
}

// 支付成功后严格幂等发码或原码升级：跨站订单按 pay_orders.site 处理，无需依赖调用方站点。
export async function fulfillOrder(env, outTradeNo, paidCents, providerOrderId = "") {
  await ensurePayTable(env.DB);
  const order = await env.DB.prepare("SELECT * FROM pay_orders WHERE out_trade_no = ? LIMIT 1").bind(outTradeNo).first();
  if (!order) return { ok: false, reason: "NOT_FOUND" };
  if (order.status === "paid") return { ok: true, alreadyPaid: true, order };
  if (order.status === "already_upgraded") return { ok: false, reason: "ALREADY_UPGRADED", order };

  const cleanProviderId = String(providerOrderId || "").trim();
  const paidInt = Number.isFinite(paidCents) ? Math.round(paidCents) : NaN;
  if (!Number.isFinite(paidInt) || paidInt < Number(order.amount_cents)) {
    try {
      await env.DB.prepare(
        "UPDATE pay_orders SET status = 'amount_mismatch', paid_cents = ?, " +
        "provider_order_id = COALESCE(NULLIF(provider_order_id, ''), ?) " +
        "WHERE out_trade_no = ? AND status = 'pending'"
      ).bind(Number.isFinite(paidInt) ? paidInt : 0, cleanProviderId || null, outTradeNo).run();
    } catch {
      // Unique constraint on provider_order_id: leave original order untouched.
    }
    return { ok: false, reason: "AMOUNT_MISMATCH", expectedCents: Number(order.amount_cents), paidCents: paidInt };
  }

  // 原子抢占：并发 Webhook / 轮询兜底 / 后台补发同时到达时，只有抢到 pending -> fulfilling 的那一个执行发码或升级。
  let claim;
  try {
    claim = await env.DB.prepare(
      "UPDATE pay_orders SET status = 'fulfilling', paid_cents = ?, provider_order_id = ? " +
      "WHERE out_trade_no = ? AND status = 'pending'"
    ).bind(paidInt, cleanProviderId || null, outTradeNo).run();
  } catch (err) {
    if (/UNIQUE/i.test(String(err?.message || ""))) {
      return { ok: false, reason: "DUPLICATE_PROVIDER_ORDER" };
    }
    throw err;
  }

  if (claim?.meta?.changes !== 1) {
    const current = await env.DB.prepare("SELECT * FROM pay_orders WHERE out_trade_no = ? LIMIT 1").bind(outTradeNo).first();
    if (current?.status === "paid") return { ok: true, alreadyPaid: true, order: current };
    return { ok: false, reason: "IN_PROGRESS", order: current };
  }

  const now = new Date().toISOString();
  const sku = SKU_CONFIG[order.sku === X4M_TRIAL_ORDER_SKU ? "xiaosimen_trial" : order.sku];
  if (!sku) {
    await env.DB.prepare("UPDATE pay_orders SET status = 'pending' WHERE out_trade_no = ? AND status = 'fulfilling'").bind(outTradeNo).run();
    return { ok: false, reason: "INVALID_SKU" };
  }
  const durationDays = order.sku === "xiaosimen_trial" ? 30 : sku.durationDays;

  let plainCode = "";
  let codeId = null;

  if (order.upgrade_code_id) {
    // 补差价原码升永久：与后台 upgradePermanent 规则一致，且同一码仅允许升级一次。
    const target = await env.DB.prepare(
      "SELECT id, code_plain, access_scope, duration_days, expires_at, referral_code FROM access_codes WHERE id = ? LIMIT 1"
    ).bind(order.upgrade_code_id).first();
    if (!target || (!target.duration_days && !target.expires_at)) {
      await env.DB.prepare(
        "UPDATE pay_orders SET status = 'already_upgraded', access_code_id = ?, access_code_plain = ? WHERE out_trade_no = ? AND status = 'fulfilling'"
      ).bind(target?.id ?? order.upgrade_code_id, target?.code_plain || "", outTradeNo).run();
      return { ok: false, reason: "ALREADY_UPGRADED" };
    }
    const nextReferral = !target.referral_code && canEarnReferralReward(target.access_scope) ? newReferralCode() : target.referral_code;
    const upgraded = await env.DB.prepare(
      "UPDATE access_codes SET duration_days = NULL, expires_at = NULL, max_devices = NULL, referral_code = COALESCE(referral_code, ?) " +
      "WHERE id = ? AND (duration_days IS NOT NULL OR expires_at IS NOT NULL)"
    ).bind(nextReferral || null, target.id).run();
    if (upgraded?.meta?.changes !== 1) {
      await env.DB.prepare(
        "UPDATE pay_orders SET status = 'already_upgraded', access_code_id = ?, access_code_plain = ? WHERE out_trade_no = ? AND status = 'fulfilling'"
      ).bind(target.id, target.code_plain || "", outTradeNo).run();
      return { ok: false, reason: "ALREADY_UPGRADED" };
    }
    plainCode = target.code_plain || "";
    codeId = target.id;
  } else {
    // 新购发码：与后台 admin/generate 规则完全同类（10 位数字码、sha256: 哈希、scope/duration_days/max_devices/referral_code/code_plain）。
    const note = `pay ${now} ${sku.scope}${durationDays ? ` trial-${durationDays}d` : ""} ${outTradeNo}`;
    const issuedNote = `网页直付 ${outTradeNo}`;
    const referralCode = !durationDays && canEarnReferralReward(sku.scope) ? newReferralCode() : null;
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const candidate = randomNumericCode(10);
      const codeHash = await hashAccessCode(candidate);
      const ins = await env.DB.prepare(
        "INSERT OR IGNORE INTO access_codes " +
        "(code_hash, note, created_at, access_scope, code_plain, issued_at, issued_note, referral_code, friend_price, duration_days, max_devices) " +
        "VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)"
      ).bind(
        codeHash, note, now, sku.scope, candidate, now, issuedNote, referralCode, durationDays, sku.maxDevices
      ).run();
      if (ins?.meta?.changes === 1) {
        const row = await env.DB.prepare("SELECT id FROM access_codes WHERE code_hash = ? LIMIT 1").bind(codeHash).first();
        if (row?.id) {
          plainCode = candidate;
          codeId = row.id;
          break;
        }
      }
    }
    if (!codeId) {
      await env.DB.prepare("UPDATE pay_orders SET status = 'pending' WHERE out_trade_no = ? AND status = 'fulfilling'").bind(outTradeNo).run();
      return { ok: false, reason: "CODE_GEN_FAILED" };
    }
  }

  await env.DB.prepare(
    "UPDATE pay_orders SET status = 'paid', access_code_plain = ?, access_code_id = ?, paid_at = ? " +
    "WHERE out_trade_no = ? AND status = 'fulfilling'"
  ).bind(plainCode, codeId, now, outTradeNo).run();

  if (order.share_code) {
    await env.DB.prepare(
      "UPDATE share_offers SET used_at = ?, used_note = ? WHERE site = ? AND verify_code = ? AND used_at IS NULL"
    ).bind(now, `pay:${outTradeNo}`, order.site, order.share_code).run();
  }

  const statSource = (order.site === "xiaosimen" ? "xiaosimen-" : "") + (order.source || "direct");
  try { await bump(env.DB, chinaDay(), statSource, "pay_success"); } catch {}

  const updated = await env.DB.prepare("SELECT * FROM pay_orders WHERE out_trade_no = ? LIMIT 1").bind(outTradeNo).first();
  return { ok: true, plainCode, codeId, upgraded: Boolean(order.upgrade_code_id), order: updated };
}

async function payWebhook(context) {
  const { request, env } = context;
  if (request.method !== "POST") return json({ ok: false }, 405);
  if (!hasAfdianApi(env)) return json({ ok: false }, 503);

  const body = await request.json().catch(() => ({}));
  const orderData = body?.data?.order;
  const outTradeNo = String(orderData?.custom_order_id || "").trim();
  const afdianTradeNo = String(orderData?.out_trade_no || "").trim();
  if (!outTradeNo || !afdianTradeNo) return json({ ec: 200, em: "" });

  // 服务端向爱发电 OpenAPI query-order 反查真伪，绝不轻信 Webhook 入参
  const verified = await verifyAfdianOrder(env, afdianTradeNo);
  if (verified.ok && verified.customOrderId === outTradeNo) {
    await fulfillOrder(env, outTradeNo, verified.amountCents, afdianTradeNo);
  }
  return json({ ec: 200, em: "" });
}

// 前端轮询订单状态：仅对下单原浏览器（校验 HttpOnly owner Cookie）返回兑换码并自动签发解锁 Cookie；
// 若仍为 pending 且距上次主动查单超过 15 秒，自动调用爱发电 query-order 兜底防漏单。
async function payStatus(context, helpers) {
  const { request, env } = context;
  const orderId = String(new URL(request.url).searchParams.get("orderId") || "").trim();
  if (!orderId) return json({ ok: false, reason: "MISSING_ORDER" }, 400);

  let order = await env.DB.prepare(
    "SELECT out_trade_no, site, sku, status, amount_cents, paid_cents, access_code_plain, access_code_id, " +
    "upgrade_code_id, referral_code, source, owner_token_hash, last_query_at FROM pay_orders WHERE out_trade_no = ? AND site = ? LIMIT 1"
  ).bind(orderId, helpers.site).first();
  if (!order) return json({ ok: false, reason: "NOT_FOUND" }, 404);

  const ownerTokens = readCookies(request.headers.get("Cookie") || "", OWNER_COOKIE_NAME);
  let owned = false;
  if (order.owner_token_hash && ownerTokens.length > 0) {
    for (const token of ownerTokens) {
      if ((await sha256Hex(token)) === order.owner_token_hash) {
        owned = true;
        break;
      }
    }
  }
  if (!owned) {
    return json({ ok: false, reason: "FORBIDDEN", message: "请在发起支付的原浏览器查看订单状态。" }, 403);
  }

  // 漏单兜底：pending 且距上次主动查单超过 15 秒时，拉取爱发电最近订单按 custom_order_id 匹配
  if (order.status === "pending" && hasAfdianApi(env)) {
    const lastMs = order.last_query_at ? Date.parse(order.last_query_at) : 0;
    if (!Number.isFinite(lastMs) || Date.now() - lastMs >= QUERY_FALLBACK_INTERVAL_MS) {
      await env.DB.prepare("UPDATE pay_orders SET last_query_at = ? WHERE out_trade_no = ?")
        .bind(new Date().toISOString(), order.out_trade_no).run();
      const recent = await queryRecentAfdianOrders(env);
      const matched = recent.find(
        (item) => String(item.customOrderId || "").trim() === order.out_trade_no && item.paid
      );
      if (matched) {
        await fulfillOrder(env, order.out_trade_no, matched.amountCents, matched.afdianTradeNo);
        order = await env.DB.prepare(
          "SELECT out_trade_no, site, sku, status, amount_cents, paid_cents, access_code_plain, access_code_id, " +
          "upgrade_code_id, referral_code, source, owner_token_hash, last_query_at FROM pay_orders WHERE out_trade_no = ? AND site = ? LIMIT 1"
        ).bind(orderId, helpers.site).first();
      }
    }
  }

  if (order.status !== "paid" || !order.access_code_id) {
    return json({
      ok: true,
      status: order.status,
      amount: Number(order.amount_cents) / 100,
      paidAmount: order.paid_cents != null ? Number(order.paid_cents) / 100 : null,
    });
  }

  return respondPaid(context, helpers, order);
}

// 已支付订单：激活当前浏览器会话并返回兑换码（status 轮询与订单号领码共用）。
async function respondPaid(context, helpers, order) {
  const res = await helpers.activateCodeSession(context, order.access_code_id, order.referral_code || "", order.source || "direct");
  const payload = await res.json();
  const out = json({
    ...payload,
    status: "paid",
    upgraded: Boolean(order.upgrade_code_id),
    accessCode: order.access_code_plain || "",
  }, res.status);
  const cookie = res.headers.get("Set-Cookie");
  if (cookie) out.headers.set("Set-Cookie", cookie);
  return out;
}

const SITE_HOSTS = { accounting: "tinawin.cc.cd", xiaosimen: "x4m.cc.cd" };
const CLAIM_FAIL_LIMIT = 10;
const CLAIM_CONTACT = "请私信我“题库”并附上爱发电订单截图，我来手动处理。";

// 用爱发电订单号自助领码：覆盖“换了浏览器付款”和“直接在爱发电主页下单（没带本站订单号）”两种情况。
// 订单号只有买家和站长能看到；每个 IP 每小时最多失败 10 次。
async function payClaim(context, helpers) {
  const { request, env } = context;
  if (request.method !== "POST") return json({ ok: false }, 405);
  if (!hasAfdianApi(env)) {
    return json({ ok: false, reason: "PAY_DISABLED", message: "网页直付尚未开启。" }, 503);
  }
  const body = await request.json().catch(() => ({}));
  const afdianNo = String(body?.afdianOrderNo || "").replace(/\s+/g, "").trim();
  const ip = clientIp(request, env) || "unknown";
  const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const fails = await env.DB.prepare("SELECT COUNT(*) AS n FROM pay_claim_failures WHERE ip = ? AND failed_at > ?")
    .bind(ip, since).first();
  if (Number(fails?.n || 0) >= CLAIM_FAIL_LIMIT) {
    return json({ ok: false, reason: "RATE_LIMITED", message: "尝试次数过多，请 1 小时后再试，或" + CLAIM_CONTACT }, 429);
  }
  const fail = async (status, reason, message) => {
    await env.DB.prepare("INSERT INTO pay_claim_failures (ip, failed_at) VALUES (?, ?)").bind(ip, new Date().toISOString()).run();
    return json({ ok: false, reason, message }, status);
  };
  if (!/^[A-Za-z0-9_-]{8,64}$/.test(afdianNo)) {
    return fail(400, "INVALID_ORDER_NO", "订单号格式不对，请在爱发电「我的订单」里复制完整订单号。");
  }

  const byProvider = () => env.DB.prepare("SELECT * FROM pay_orders WHERE provider_order_id = ? LIMIT 1").bind(afdianNo).first();
  let order = await byProvider();
  if (order?.site === helpers.site && order.sku === X4M_TRIAL_ORDER_SKU && order.status === "pending") {
    const verified = await verifyAfdianOrder(env, afdianNo);
    if (verified.ok && verified.customOrderId === order.out_trade_no) {
      await fulfillOrder(env, order.out_trade_no, verified.amountCents, afdianNo);
      order = await byProvider();
    }
  }
  if (!order) {
    const verified = await verifyAfdianOrder(env, afdianNo);
    if (!verified.ok) {
      return fail(404, "NOT_PAID", "没有查到这笔已付款的爱发电订单，请核对订单号；刚付完款的话等 1 分钟再试。");
    }
    if (verified.customOrderId) {
      const linked = await env.DB.prepare("SELECT * FROM pay_orders WHERE out_trade_no = ? LIMIT 1").bind(verified.customOrderId).first();
      if (!linked) return fail(404, "ORDER_NOT_FOUND", "这笔订单不是从本站发起的，" + CLAIM_CONTACT);
      if (linked.status === "pending") await fulfillOrder(env, linked.out_trade_no, verified.amountCents, afdianNo);
      order = await env.DB.prepare("SELECT * FROM pay_orders WHERE out_trade_no = ? LIMIT 1").bind(verified.customOrderId).first();
    } else {
      // 买家直接在爱发电主页下单：按实付金额匹配本站可自助领取的档位（不含分享价、补差价）。
      // 两站共用的早期 ¥19.9 爱发电主页方案没有本站订单号，仍按该方案原有期限领取。
      const skuKey = Object.keys(SKU_CONFIG).find((key) => {
        const s = SKU_CONFIG[key];
        return s.kind === "new" && !s.requiresShare && (s.site === helpers.site || s.site === "any") &&
          s.amountCents === verified.amountCents;
      });
      if (!skuKey) {
        return json({ ok: false, reason: "UNMATCHED_AMOUNT", message: "这笔订单的金额对应不到本站可自助领取的档位（分享价、补差价需从本站按钮发起），" + CLAIM_CONTACT }, 409);
      }
      const prefix = helpers.site === "accounting" ? "KZ" : "X4M";
      const outTradeNo = `${prefix}${Date.now().toString(36).toUpperCase()}${randomChars(6)}`;
      await env.DB.prepare(
        "INSERT INTO pay_orders (out_trade_no, site, sku, provider, amount_cents, status, source, created_at) " +
        "VALUES (?, ?, ?, 'afdian', ?, 'pending', 'afdian', ?)"
      ).bind(outTradeNo, helpers.site, skuKey, SKU_CONFIG[skuKey].amountCents, new Date().toISOString()).run();
      await fulfillOrder(env, outTradeNo, verified.amountCents, afdianNo);
      order = await byProvider();
    }
  }

  if (!order) return json({ ok: false, reason: "IN_PROGRESS", message: "订单正在处理，请 1 分钟后再试。" }, 409);
  const isBundle = SKU_CONFIG[order.sku]?.scope === "bundle";
  if (order.site !== helpers.site && !isBundle) {
    const host = SITE_HOSTS[order.site] || "另一个题库";
    return json({ ok: false, reason: "WRONG_SITE", message: `这是另一个题库的订单，请打开 ${host} 用同一个订单号领取。` }, 409);
  }
  if (order.status === "already_upgraded") {
    return json({ ok: false, reason: "ALREADY_UPGRADED", message: "这笔补差价对应的试用兑换码已经升级过了，" + CLAIM_CONTACT }, 409);
  }
  if (order.status === "amount_mismatch") {
    return json({ ok: false, reason: "AMOUNT_MISMATCH", message: "这笔订单实付金额不足，" + CLAIM_CONTACT }, 409);
  }
  if (order.status !== "paid" || !order.access_code_id) {
    return json({ ok: false, reason: "IN_PROGRESS", message: "订单正在处理，请 1 分钟后再试。" }, 409);
  }
  return respondPaid(context, helpers, order);
}

async function callAfdianQueryOrder(env, paramsObj) {
  const ts = Math.floor(Date.now() / 1000);
  const params = JSON.stringify(paramsObj);
  const userId = String(env.AFDIAN_USER_ID || "").trim();
  const token = String(env.AFDIAN_TOKEN || "").trim();
  const sign = md5Hex(`${token}params${params}ts${ts}user_id${userId}`);
  const resp = await fetch(AFDIAN_QUERY_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id: userId, params, ts, sign }),
  });
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok || Number(data?.ec) !== 200) return { ok: false, list: [], raw: data };
  const list = Array.isArray(data?.data?.list) ? data.data.list : [];
  return { ok: true, list, raw: data };
}

function normalizeAfdianItem(item) {
  if (!item || typeof item !== "object") return null;
  return {
    afdianTradeNo: String(item.out_trade_no || "").trim(),
    customOrderId: String(item.custom_order_id || "").trim(),
    planId: String(item.plan_id || "").trim(),
    status: Number(item.status),
    paid: Number(item.status) === 2,
    amountCents: Math.round(Number(item.total_amount || 0) * 100),
    totalAmount: String(item.total_amount || "0"),
    remark: String(item.remark || ""),
    createTime: item.create_time || null,
  };
}

export async function verifyAfdianOrder(env, afdianTradeNo) {
  try {
    const cleanId = String(afdianTradeNo || "").trim();
    if (!cleanId) return { ok: false };
    const result = await callAfdianQueryOrder(env, { out_trade_no: cleanId });
    if (!result.ok) return { ok: false };
    const item = normalizeAfdianItem(result.list.find((r) => String(r?.out_trade_no || "").trim() === cleanId) || result.list[0]);
    if (!item || !item.paid) return { ok: false, item };
    return {
      ok: true,
      afdianTradeNo: item.afdianTradeNo,
      customOrderId: item.customOrderId,
      amountCents: item.amountCents,
      item,
    };
  } catch {
    return { ok: false };
  }
}

export async function queryRecentAfdianOrders(env, page = 1, perPage = 50) {
  try {
    const result = await callAfdianQueryOrder(env, { page, per_page: perPage });
    if (!result.ok) return [];
    return result.list.map(normalizeAfdianItem).filter(Boolean);
  } catch {
    return [];
  }
}

// 轻量纯 JS MD5（仅用于爱发电 OpenAPI query-order 签名，零外部依赖）
export function md5Hex(str) {
  const bytes = new TextEncoder().encode(String(str));
  const len = bytes.length;
  const words = new Int32Array((((len + 8) >>> 6) + 1) << 4);
  for (let i = 0; i < len; i++) words[i >> 2] |= bytes[i] << ((i % 4) << 3);
  words[len >> 2] |= 0x80 << ((len % 4) << 3);
  words[words.length - 2] = len << 3;
  words[words.length - 1] = len >>> 29;
  let a = 0x67452301, b = -0x10325477, c = -0x67452302, d = 0x10325476;
  const S = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21];
  const K = new Int32Array(64);
  for (let i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) | 0;
  const rotl = (x, n) => (x << n) | (x >>> (32 - n));
  for (let i = 0; i < words.length; i += 16) {
    let A = a, B = b, C = c, D = d;
    for (let j = 0; j < 64; j++) {
      let f, g;
      if (j < 16) { f = (B & C) | (~B & D); g = j; }
      else if (j < 32) { f = (D & B) | (~D & C); g = (5 * j + 1) % 16; }
      else if (j < 48) { f = B ^ C ^ D; g = (3 * j + 5) % 16; }
      else { f = C ^ (B | ~D); g = (7 * j) % 16; }
      const tmp = D;
      D = C;
      C = B;
      B = (B + rotl((A + f + K[j] + words[i + g]) | 0, S[(j >> 4) * 4 + (j % 4)])) | 0;
      A = tmp;
    }
    a = (a + A) | 0; b = (b + B) | 0; c = (c + C) | 0; d = (d + D) | 0;
  }
  return [a, b, c, d].map((n) => {
    let h = "";
    for (let i = 0; i < 4; i++) h += ((n >>> (i * 8)) & 0xff).toString(16).padStart(2, "0");
    return h;
  }).join("");
}

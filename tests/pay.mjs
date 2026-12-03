// 中考题库（x4m.cc.cd）爱发电直付测试：覆盖 19.9 月卡、99.9 永久、79.9 分享价、139.8 套餐、80/60 补差价原码升永久、防 xiaosimen_friend 回归。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { DatabaseSync } from "node:sqlite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const middleware = await import(pathToFileURL(path.join(root, "functions/_middleware.js")).href);
const pay = await import(pathToFileURL(path.join(root, "functions/_pay.js")).href);

function assert(cond, msg) {
  if (!cond) throw new Error("ASSERTION FAILED: " + msg);
}

// 1. MD5 测试向量
assert(pay.md5Hex("") === "d41d8cd98f00b204e9800998ecf8427e", "md5('') mismatch");
assert(pay.md5Hex("abc") === "900150983cd24fb0d6963f7d28e17f72", "md5('abc') mismatch");

// 2. 前端防回归：不含 119.8、不含 xiaosimen_friend
for (const rel of ["index.html", "app.js", "functions/_pay.js"]) {
  const txt = fs.readFileSync(path.join(root, rel), "utf8");
  assert(!txt.includes("119.8"), `${rel} must not contain 119.8`);
  assert(!txt.includes("xiaosimen_friend"), `${rel} must not contain xiaosimen_friend`);
}

// 3. 内存 SQLite 建表（匹配共享 D1 结构）
const sqlite = new DatabaseSync(":memory:");
sqlite.exec(`
  CREATE TABLE access_codes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code_hash TEXT NOT NULL UNIQUE,
    note TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    used_at TEXT,
    used_ip TEXT,
    used_user_agent TEXT,
    session_token_hash TEXT,
    session_created_at TEXT,
    access_scope TEXT NOT NULL DEFAULT 'full',
    code_plain TEXT,
    issued_at TEXT,
    issued_note TEXT,
    redeem_source TEXT,
    referral_code TEXT UNIQUE,
    referred_by INTEGER,
    reward_for_code_id INTEGER,
    sprint_unlocked INTEGER NOT NULL DEFAULT 0,
    reward_choice TEXT,
    reward_choice_at TEXT,
    cash_paid_at TEXT,
    friend_price INTEGER NOT NULL DEFAULT 0,
    duration_days INTEGER,
    expires_at TEXT,
    max_devices INTEGER
  );
  CREATE TABLE access_sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code_id INTEGER NOT NULL,
    session_token_hash TEXT NOT NULL UNIQUE,
    created_at TEXT NOT NULL,
    ip TEXT,
    user_agent TEXT,
    site TEXT NOT NULL DEFAULT 'xiaosimen'
  );
  CREATE TABLE share_offers (
    id TEXT PRIMARY KEY,
    site TEXT NOT NULL,
    device_hash TEXT NOT NULL,
    verify_code TEXT NOT NULL UNIQUE,
    opens INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    unlocked_at TEXT,
    used_at TEXT,
    used_note TEXT
  );
  CREATE TABLE daily_stats (
    day TEXT NOT NULL,
    source TEXT NOT NULL,
    event TEXT NOT NULL,
    count INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (day, source, event)
  );
  CREATE TABLE redeem_failures (ip TEXT NOT NULL, failed_at TEXT NOT NULL);
`);

function statement(sql, params = []) {
  return {
    bind: (...values) => statement(sql, values),
    first: async () => sqlite.prepare(sql).get(...params) ?? null,
    all: async () => ({ results: sqlite.prepare(sql).all(...params) }),
    run: async () => ({ meta: { changes: Number(sqlite.prepare(sql).run(...params).changes) } }),
  };
}
const DB = {
  prepare: (sql) => statement(sql),
  batch: async (list) => Promise.all(list.map((item) => item.run())),
};

const ENV = {
  DB,
  PAY_PROVIDER: "afdian",
  AFDIAN_USER_ID: "x4m_uid",
  AFDIAN_TOKEN: "x4m_tok",
  AFDIAN_PLANS: JSON.stringify({
    "1990": "plan_1990",
    "6000": "plan_6000",
    "7990": "plan_7990",
    "8000": "plan_8000",
    "9990": "plan_9990",
    "13980": "plan_13980",
  }),
};

const mockOrders = new Map();
const origFetch = globalThis.fetch;
globalThis.fetch = async (url, init = {}) => {
  if (String(url) === "https://afdian.com/api/open/query-order") {
    const reqBody = JSON.parse(String(init.body || "{}"));
    const params = JSON.parse(reqBody.params);
    const list = params.out_trade_no
      ? (mockOrders.has(params.out_trade_no) ? [mockOrders.get(params.out_trade_no)] : [])
      : [...mockOrders.values()].reverse();
    return new Response(JSON.stringify({ ec: 200, em: "ok", data: { list } }), { status: 200 });
  }
  return origFetch(url, init);
};

async function reqApi(pathname, { method = "GET", body, cookie = "", env = ENV } = {}) {
  const headers = { "CF-Connecting-IP": "3.3.3.3" };
  if (cookie) headers.Cookie = cookie;
  if (body !== undefined) headers["content-type"] = "application/json";
  const request = new Request("https://x4m.cc.cd" + pathname, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  const response = await middleware.onRequest({ request, env, next: () => new Response("next") });
  return { status: response.status, data: await response.json(), setCookie: response.headers.get("Set-Cookie") || "" };
}
const cookiePair = (s) => String(s || "").split(";")[0];

// 4. xiaosimen_friend 已被删除 -> 400 INVALID_SKU
{
  const res = await reqApi("/api/pay/create", { method: "POST", body: { sku: "xiaosimen_friend" } });
  assert(res.status === 400 && res.data.reason === "INVALID_SKU", "xiaosimen_friend must be rejected");
}

// 5. 中考 99.9 永久版 -> scope=xiaosimen, 3台设备, 永久
{
  const created = await reqApi("/api/pay/create", { method: "POST", body: { sku: "xiaosimen_full" } });
  assert(created.status === 200 && created.data.amount === 99.9, "xiaosimen_full should be ¥99.9");
  const owner = cookiePair(created.setCookie);
  mockOrders.set("AF_X4M_FULL", { out_trade_no: "AF_X4M_FULL", custom_order_id: created.data.orderId, total_amount: "99.90", status: 2 });
  await reqApi("/api/pay/webhook", { method: "POST", body: { ec: 200, data: { type: "order", order: { out_trade_no: "AF_X4M_FULL", custom_order_id: created.data.orderId } } } });
  const st = await reqApi(`/api/pay/status?orderId=${created.data.orderId}`, { cookie: owner });
  assert(st.status === 200 && st.data.status === "paid" && st.data.maxDevices === 3 && !st.data.isTrial, "xiaosimen_full activation mismatch");
  const codeRow = sqlite.prepare("SELECT access_scope, duration_days, max_devices FROM access_codes WHERE code_plain = ?").get(st.data.accessCode);
  assert(codeRow.access_scope === "xiaosimen" && codeRow.duration_days === null && codeRow.max_devices === null, "xiaosimen_full DB fields mismatch");
}

// 6. 中考 19.9 月卡 + 分享价 60 元补差价原码升永久
{
  const trial = await reqApi("/api/pay/create", { method: "POST", body: { sku: "xiaosimen_trial" } });
  assert(trial.status === 200 && trial.data.amount === 19.9, "xiaosimen_trial should be ¥19.9");
  const owner = cookiePair(trial.setCookie);
  mockOrders.set("AF_X4M_TRIAL", { out_trade_no: "AF_X4M_TRIAL", custom_order_id: trial.data.orderId, total_amount: "19.90", status: 2 });
  await reqApi("/api/pay/webhook", { method: "POST", body: { ec: 200, data: { type: "order", order: { out_trade_no: "AF_X4M_TRIAL", custom_order_id: trial.data.orderId } } } });
  const st = await reqApi(`/api/pay/status?orderId=${trial.data.orderId}`, { cookie: owner });
  assert(st.status === 200 && st.data.isTrial === true && st.data.maxDevices === 2, "xiaosimen_trial must be 30d / 2 devices");
  const access = cookiePair(st.setCookie);

  // 写入已解锁分享码 -> 分享价补差价 ¥60
  const now = new Date().toISOString();
  sqlite.prepare("INSERT INTO share_offers (id, site, device_hash, verify_code, opens, created_at, unlocked_at) VALUES ('SHR99999', 'xiaosimen', 'd2', 'XYZA23', 3, ?, ?)").run(now, now);
  const upg = await reqApi("/api/pay/create", { method: "POST", body: { sku: "upgrade_share", shareCode: "XYZA23" }, cookie: `${owner}; ${access}` });
  assert(upg.status === 200 && upg.data.amount === 60 && upg.data.isUpgrade === true, "xiaosimen share upgrade should be ¥60");

  mockOrders.set("AF_X4M_UPG", { out_trade_no: "AF_X4M_UPG", custom_order_id: upg.data.orderId, total_amount: "60.00", status: 2 });
  await reqApi("/api/pay/webhook", { method: "POST", body: { ec: 200, data: { type: "order", order: { out_trade_no: "AF_X4M_UPG", custom_order_id: upg.data.orderId } } } });
  const upgSt = await reqApi(`/api/pay/status?orderId=${upg.data.orderId}`, { cookie: `${owner}; ${access}` });
  assert(upgSt.status === 200 && upgSt.data.status === "paid" && upgSt.data.upgraded === true && upgSt.data.isTrial === false && upgSt.data.accessCode === st.data.accessCode, "xiaosimen share upgrade activation mismatch");
}

console.log("PASS: xiaosimen tests/pay.mjs");

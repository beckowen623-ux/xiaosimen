// 分享立省组件（考证站 & 中考站共用，两仓库保持完全一致）。
// 页面放置 <div data-share-offer data-price="..." data-save="..." data-message="..." data-poster-hook="..." data-poster-title="..." data-poster-sub="..." data-poster-points="标题::说明|..." data-poster-proof="..." data-poster-wechat="..." data-poster-colors="#accent,#dark"></div>
// 访客带着 ?s=<id> 打开网站时，自动上报一次“打开”，服务器按网络、设备去重并排除分享者本人。
// 同步提醒：两站每次上新核心王牌功能（如精讲课/一图读懂/答题助手/真题打印/压轴模型等），务必同步更新各站 data-message、data-poster-points 与一分钟演示视频！
(() => {
  const DEVICE_KEY = "share-device";
  const ID_RE = /^[A-Z2-9]{8}$/;
  let deviceId = "";
  try {
    deviceId = localStorage.getItem(DEVICE_KEY) || "";
    if (!/^[a-z0-9-]{16,64}$/i.test(deviceId)) {
      deviceId = (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2) + "xxxxxxxx").slice(0, 36);
      localStorage.setItem(DEVICE_KEY, deviceId);
    }
  } catch {
    deviceId = "tmp-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 14);
  }

  const post = (path, body) => fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...body, device: deviceId }), cache: "no-store" })
    .then((r) => r.json()).catch(() => ({ ok: false }));

  // 1. 访客打开分享链接：每个链接在本浏览器只上报一次
  try {
    const s = (new URLSearchParams(location.search).get("s") || "").trim().toUpperCase();
    if (ID_RE.test(s) && !localStorage.getItem("share-opened-" + s)) {
      post("/api/share/open", { s }).then(() => { try { localStorage.setItem("share-opened-" + s, "1"); } catch {} });
    }
  } catch {}

  // 2. 分享者自己的进度
  let cache = null;
  let cacheAt = 0;
  async function loadMine(force) {
    if (!force && cache && Date.now() - cacheAt < 30000) return cache;
    const data = await post("/api/share/me", {});
    if (data.ok) {
      cache = data;
      cacheAt = Date.now();
      try { window.dispatchEvent(new CustomEvent("share-offer-updated", { detail: data })); } catch {}
    }
    return data;
  }

  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch {}
    try { const t = el("textarea"); t.value = text; document.body.append(t); t.select(); const ok = document.execCommand("copy"); t.remove(); return ok; } catch { return false; }
  }

  function loadQr() {
    if (window.qrcode) return Promise.resolve(window.qrcode);
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "./qrcode.js";
      script.onload = () => (window.qrcode ? resolve(window.qrcode) : reject(new Error("qr")));
      script.onerror = reject;
      document.head.append(script);
    });
  }

  function wrap(ctx, text, width) {
    const lines = [];
    let line = "";
    for (const ch of text) {
      if (ctx.measureText(line + ch).width > width && line) { lines.push(line); line = ch; } else line += ch;
    }
    if (line) lines.push(line);
    return lines;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function parsePoints(raw) {
    return (raw || "").split("|").map((s) => s.trim()).filter(Boolean).map((item) => {
      const idx = item.indexOf("::");
      if (idx > 0) return { head: item.slice(0, idx).trim(), desc: item.slice(idx + 2).trim() };
      return { head: "", desc: item };
    });
  }

  // 3. 去广告感的「真实推荐/求助省钱」手账卡片海报（默认无二维码防微信拦截，可选附带二维码供系统相机/QQ/小红书扫）
  async function makePoster(box, link, status, withQr) {
    status.textContent = "正在生成推荐图……";
    let qr = null;
    if (withQr) {
      try {
        const make = await loadQr();
        qr = make(0, "M");
        qr.addData(link);
        qr.make();
      } catch {
        status.textContent = "二维码模块加载失败，已自动切换为无码短网址海报。";
        withQr = false;
      }
    }
    const save = box.dataset.save || "10";
    const hook = box.dataset.posterHook || `求 3 位朋友帮点一下，让我立省 ¥${save} 买永久版 🙏`;
    const title = box.dataset.posterTitle || "爱丽克丝综合学习站";
    const sub = box.dataset.posterSub || "不只是刷题，是一套真正省时间的综合学习站";
    const proof = box.dataset.posterProof || "";
    const wechat = box.dataset.posterWechat || "";
    const freeTip = box.dataset.posterFree || "点开就能直接免费体验，你打开看一眼就算帮我省钱啦";
    const points = parsePoints(box.dataset.posterPoints);
    const colors = (box.dataset.posterColors || "#0f766e,#134e4a").split(",");
    const accent = colors[0] || "#0f766e";
    const accentDark = colors[1] || accent;
    const shortUrl = link.replace(/^https?:\/\//i, "");

    const W = 1080;
    const padX = 64;
    const cardW = W - padX * 2;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) { status.textContent = "推荐图暂时生成不了。"; return; }
    const font = (size, weight) => `${weight} ${size}px "PingFang SC", "Microsoft YaHei", sans-serif`;
    const mono = (size, weight) => `${weight} ${size}px "Consolas", "SFMono-Regular", Menlo, monospace`;

    // Pre-measure layout
    ctx.font = font(34, 700);
    const hookLines = wrap(ctx, hook, cardW - 64);
    const hookH = hookLines.length * 46 + 44;

    ctx.font = font(62, 800);
    const titleLines = wrap(ctx, title, cardW).slice(0, 2);
    ctx.font = font(32, 600);
    const subLines = wrap(ctx, sub, cardW);

    const pointLayouts = points.map((p) => {
      ctx.font = font(34, 800);
      const hLines = p.head ? wrap(ctx, p.head, cardW - 116) : [];
      ctx.font = font(29, 500);
      const dLines = wrap(ctx, p.desc, cardW - 116);
      const h = (hLines.length ? hLines.length * 44 + 8 : 0) + dLines.length * 42 + 40;
      return { hLines, dLines, h };
    });
    const pointsTotalH = pointLayouts.reduce((s, p) => s + p.h + 18, 0);

    let proofLines = [];
    let proofH = 0;
    if (proof) {
      ctx.font = font(28, 700);
      proofLines = wrap(ctx, "🏅 " + proof, cardW - 56);
      proofH = proofLines.length * 40 + 36;
    }

    const bottomH = withQr ? 390 : 340;
    const wechatH = wechat ? 56 : 0;
    const topCursor = 56;
    const titleY = topCursor + hookH + 64;
    const subY = titleY + titleLines.length * 74 + 14;
    const pointsY = subY + subLines.length * 44 + 34;
    const proofY = pointsY + pointsTotalH + 6;
    const bottomY = proofY + (proofH ? proofH + 26 : 6);
    const H = bottomY + bottomH + wechatH + 56;

    canvas.width = W;
    canvas.height = H;

    // Warm study-note paper background (authentic, zero ad vibe)
    ctx.fillStyle = "#faf8f4";
    ctx.fillRect(0, 0, W, H);
    // Top accent bar
    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, W, 16);

    const drawText = (v, x, y, size, weight, color, align = "left", isMono = false) => {
      ctx.fillStyle = color;
      ctx.font = isMono ? mono(size, weight) : font(size, weight);
      ctx.textAlign = align;
      ctx.fillText(v, x, y);
    };

    // 1. Authentic first-person help banner
    roundRect(ctx, padX, topCursor, cardW, hookH, 20);
    ctx.fillStyle = "#fff3cd";
    ctx.fill();
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 3;
    ctx.stroke();
    hookLines.forEach((l, i) => drawText(l, W / 2, topCursor + 46 + i * 46, 34, 800, "#78350f", "center"));

    // 2. Title & positioning subtitle
    titleLines.forEach((l, i) => drawText(l, padX, titleY + i * 74, 62, 800, "#111827"));
    subLines.forEach((l, i) => drawText(l, padX, subY + i * 44, 32, 600, accent));

    // 3. Killer differentiator cards
    let y = pointsY;
    pointLayouts.forEach((pl, idx) => {
      roundRect(ctx, padX, y, cardW, pl.h, 18);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.strokeStyle = "#e5e7eb";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Number pill
      roundRect(ctx, padX + 24, y + 24, 52, 52, 14);
      ctx.fillStyle = accent;
      ctx.fill();
      drawText(String(idx + 1), padX + 50, y + 61, 30, 800, "#ffffff", "center");

      let cy = y + 52;
      if (pl.hLines.length) {
        pl.hLines.forEach((l) => { drawText(l, padX + 94, cy, 34, 800, "#111827"); cy += 44; });
        cy += 4;
      }
      pl.dLines.forEach((l) => { drawText(l, padX + 94, cy, 29, 500, "#374151"); cy += 42; });
      y += pl.h + 18;
    });

    // 4. Proof strip
    if (proofH) {
      roundRect(ctx, padX, proofY, cardW, proofH, 16);
      ctx.fillStyle = "#eef6f4";
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;
      ctx.stroke();
      proofLines.forEach((l, i) => drawText(l, padX + 28, proofY + 42 + i * 40, 28, 700, accentDark));
    }

    // 5. Anti-WeChat-block short URL & 2-step guide box
    roundRect(ctx, padX, bottomY, cardW, bottomH, 24);
    const g = ctx.createLinearGradient(padX, bottomY, padX + cardW, bottomY + bottomH);
    g.addColorStop(0, accentDark);
    g.addColorStop(1, accent);
    ctx.fillStyle = g;
    ctx.fill();

    if (withQr && qr) {
      const qrSize = 236;
      const qrX = padX + cardW - qrSize - 42;
      const qrY = bottomY + (bottomH - qrSize) / 2 - 14;
      roundRect(ctx, qrX - 16, qrY - 16, qrSize + 32, qrSize + 32, 14);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      const count = qr.getModuleCount();
      const cell = qrSize / count;
      ctx.fillStyle = "#111111";
      for (let r = 0; r < count; r += 1) for (let c = 0; c < count; c += 1) if (qr.isDark(r, c)) ctx.fillRect(qrX + c * cell, qrY + r * cell, Math.ceil(cell), Math.ceil(cell));
      drawText("系统相机/QQ扫码", qrX + qrSize / 2, qrY + qrSize + 44, 22, 600, "#e2f3ee", "center");

      const leftW = cardW - qrSize - 110;
      drawText("怎么帮我点开（防微信拦截）", padX + 34, bottomY + 62, 32, 800, "#ffe5aa");
      roundRect(ctx, padX + 34, bottomY + 86, leftW, 74, 14);
      ctx.fillStyle = "rgba(255,255,255,0.16)";
      ctx.fill();
      drawText(shortUrl, padX + 54, bottomY + 134, 30, 800, "#ffffff", "left", true);
      ctx.font = font(26, 600);
      const tips = [
        "① 微信直扫会拦截：直接复制文字短网址到浏览器",
        "② 或微信点开后点右上角「···」→ 在浏览器打开",
        "③ " + freeTip,
      ];
      let ty = bottomY + 206;
      tips.forEach((t) => {
        wrap(ctx, t, leftW).forEach((l) => { drawText(l, padX + 34, ty, 25, 500, "#f3faf8"); ty += 36; });
      });
    } else {
      drawText("怎么帮我点开（微信防拦截 · 2 步直达）", W / 2, bottomY + 62, 34, 800, "#ffe5aa", "center");
      roundRect(ctx, padX + 44, bottomY + 90, cardW - 88, 86, 16);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      drawText(shortUrl, W / 2, bottomY + 148, 42, 800, accentDark, "center", true);
      drawText("① 复制群里/朋友圈配文的短网址（或手输上方网址）到手机浏览器打开", W / 2, bottomY + 226, 27, 600, "#ffffff", "center");
      drawText("② 若在微信里点开提示拦截 → 点右上角「···」选「在浏览器打开」即可", W / 2, bottomY + 268, 27, 600, "#ffffff", "center");
      drawText("✨ " + freeTip, W / 2, bottomY + 314, 26, 700, "#ffe5aa", "center");
    }

    if (wechat) {
      drawText(`防失联 / 看更多干货 · 微信搜公众号「${wechat}」`, W / 2, bottomY + bottomH + 46, 28, 700, "#4b5563", "center");
    }

    const url = canvas.toDataURL("image/png");
    const overlay = el("dialog", "share-poster-overlay");
    const card = el("div", "share-poster-card");
    const img = el("img");
    img.src = url;
    img.alt = "真实推荐图";
    const tip = el("p", "", "长按图片保存到相册，发群里或朋友圈时把上面的“真实求助文案”一起粘贴发出（朋友复制短网址到浏览器打开即可计数）。");
    const actions = el("div", "share-poster-actions");
    const download = el("a", "share-offer-btn primary", "下载图片");
    download.href = url;
    download.download = "share-recommend.png";
    const close = el("button", "share-offer-btn", "关闭");
    close.type = "button";
    const dismiss = () => { try { overlay.close(); } catch {} overlay.remove(); };
    close.addEventListener("click", dismiss);
    actions.append(download, close);
    card.append(tip, img, actions);
    overlay.append(card);
    overlay.addEventListener("click", (e) => { if (e.target === overlay) dismiss(); });
    overlay.addEventListener("cancel", (e) => { e.preventDefault(); dismiss(); });
    document.body.append(overlay);
    if (typeof overlay.showModal === "function") overlay.showModal();
    status.textContent = withQr
      ? "带二维码推荐图已生成（建议配文案短网址一起发，防微信拦截）。"
      : "防拦截推荐图已生成！长按保存，发群/朋友圈配上短网址文案，更像真实分享。";
  }

  function shareLink(id) {
    const url = new URL(location.origin + "/");
    url.searchParams.set("s", id);
    return url.href;
  }

  async function mount(box) {
    if (box.dataset.shareMounted) return;
    const dialog = box.closest("dialog");
    if (dialog && !dialog.open) return;
    box.dataset.shareMounted = "1";
    const price = box.dataset.price || "49.9";
    const save = box.dataset.save || (Number(price) >= 70 ? "20" : "10");
    const message = box.dataset.message || "";
    box.classList.add("share-offer");
    box.replaceChildren(el("p", "share-offer-loading", "正在生成你的专属短网址……"));
    const data = await loadMine(false);
    if (!data.ok) {
      box.replaceChildren(el("p", "share-offer-tip", "分享优惠暂时加载不了，请稍后刷新再试；也可以在闲鱼联系作者。"));
      return;
    }
    render(box, data, price, message, save);
  }

  function render(box, data, price, message, save = "10") {
    const link = shareLink(data.id);
    const shortUrl = link.replace(/^https?:\/\//i, "");
    const wechat = box.dataset.posterWechat || "";
    const tail = `\n👉 ${link}\n（微信点不开就点右上角「··· → 在浏览器打开」，或直接把 ${shortUrl} 复制到手机浏览器）`
      + (wechat ? `\n防失联可搜公众号：${wechat}` : "");
    const text = message ? message + tail : link;

    const head = el("div", "share-offer-head");
    head.append(el("strong", "", `分享立省 ¥${save}（解锁价 ¥${price}）`), el("b", "", `省 ¥${save}`));

    const intro = el("p", "", `把下面这段真实求助文案（或生成防拦截推荐图）发到学习群、朋友圈或私聊。只要 ${data.required} 位不同朋友在浏览器点开你的短网址，立刻解锁 6 位验证码，按 ¥${price} 入手永久版！`);

    // Highlight why friends actually click (top killer points preview)
    const pts = parsePoints(box.dataset.posterPoints);
    const pitchBox = pts.length ? el("div", "share-offer-pitch") : null;
    if (pitchBox) {
      pitchBox.append(el("div", "share-offer-pitch-title", "✨ 这份分享帮你的朋友一眼看到我们和普通题库的区别："));
      const ul = el("ul");
      pts.slice(0, 4).forEach((p) => {
        const li = el("li");
        if (p.head) li.append(el("b", "", p.head + "："), document.createTextNode(p.desc));
        else li.textContent = p.desc;
        ul.append(li);
      });
      pitchBox.append(ul);
    }

    const pre = el("div", "share-offer-text", text);
    const status = el("p", "share-offer-status");

    const copyBtn = el("button", "share-offer-btn primary", "📋 复制分享文案（真实求助版）");
    copyBtn.type = "button";
    copyBtn.addEventListener("click", async () => {
      status.textContent = (await copyText(text))
        ? "✅ 文案已复制！发群里/朋友圈时，建议顺手配一张下面的“防拦截推荐图”，点开率高很多。"
        : "复制失败，请长按上面的文字手动复制。";
    });

    const copyUrlBtn = el("button", "share-offer-btn", "🔗 只复制短网址");
    copyUrlBtn.type = "button";
    copyUrlBtn.addEventListener("click", async () => {
      status.textContent = (await copyText(link))
        ? `✅ 专属短网址已复制：${shortUrl}`
        : "复制失败，请手动复制上方网址。";
    });

    const qrOpt = el("label", "share-offer-qr-opt");
    const qrCheck = document.createElement("input");
    qrCheck.type = "checkbox";
    qrOpt.append(qrCheck, document.createTextNode(" 推荐图附带二维码（仅系统相机/QQ/小红书扫，微信直扫会拦截）"));

    const posterBtn = el("button", "share-offer-btn primary", "🖼️ 生成防拦截推荐图");
    posterBtn.type = "button";
    posterBtn.addEventListener("click", () => makePoster(box, link, status, qrCheck.checked));

    const btnRow = el("div", "share-offer-row");
    btnRow.append(copyBtn, posterBtn, copyUrlBtn);

    const bar = el("div", "share-offer-bar");
    const fill = el("i");
    fill.style.width = Math.round(Math.min(data.opens, data.required) / data.required * 100) + "%";
    bar.append(fill);
    const progress = el("p", "share-offer-progress", data.unlocked ? "✅ 已有 " + data.required + " 位朋友打开，分享优惠已解锁！" : `当前进度：已有 ${data.opens} / ${data.required} 位朋友打开`);
    const refresh = el("button", "share-offer-btn", "刷新进度");
    refresh.type = "button";
    refresh.addEventListener("click", async () => {
      refresh.disabled = true;
      const d = await loadMine(true);
      refresh.disabled = false;
      if (d.ok) { box.dataset.shareMounted = ""; render(box, d, price, message, save); box.dataset.shareMounted = "1"; }
    });

    const parts = [head, intro];
    if (pitchBox) parts.push(pitchBox);
    parts.push(pre, btnRow, qrOpt, status, bar, progress);
    if (data.unlocked) {
      const codeBox = el("div", "share-offer-code");
      codeBox.append(el("span", "", "分享验证码"), el("b", "", data.verifyCode));
      const copyCode = el("button", "share-offer-btn primary", "复制验证码");
      copyCode.type = "button";
      copyCode.addEventListener("click", async () => { status.textContent = (await copyText(data.verifyCode)) ? "验证码已复制，直接点下方微信/支付宝付款或在闲鱼发给作者即可。" : "复制失败，请手动记下验证码。"; });
      parts.push(codeBox, copyCode, el("p", "share-offer-tip", data.used ? "这个验证码已经用过了。" : `已自动带入上方直接付按钮，也可在闲鱼把验证码发给作者按 ¥${price} 改价。每个验证码限用一次。`));
    } else {
      parts.push(refresh);
    }
    parts.push(el("p", "share-offer-tip", "防拦截提醒：微信直接扫码会被拦截，默认生成无码短网址推荐图，配文案发出最稳。自己点开不算；同一 Wi-Fi 下多位朋友只算 1 位。"));
    box.replaceChildren(...parts);
  }

  function scan(root) {
    (root.querySelectorAll ? root.querySelectorAll("[data-share-offer]") : []).forEach((box) => { if (!box.dataset.shareMounted) mount(box); });
  }

  const style = el("style");
  style.textContent = `.share-offer{display:grid;gap:10px;padding:14px;border:2px solid #f59e0b;border-radius:12px;background:#fffbeb;color:#422006;text-align:left}
.share-offer-head{display:flex;justify-content:space-between;align-items:baseline}.share-offer-head strong{font-size:1.05rem}.share-offer-head b{color:#b45309;font-size:1.15rem}
.share-offer p{margin:0;line-height:1.6;font-size:.92rem}
.share-offer-pitch{padding:10px 12px;border-radius:8px;background:#fff;border:1px solid #fde68a}
.share-offer-pitch-title{font-size:.86rem;font-weight:700;color:#92400e;margin-bottom:6px}
.share-offer-pitch ul{margin:0;padding-left:18px;display:grid;gap:4px;font-size:.84rem;line-height:1.5;color:#374151}
.share-offer-text{white-space:pre-wrap;word-break:break-all;max-height:8.5em;overflow:auto;padding:10px;border-radius:8px;background:#fff;border:1px dashed #f59e0b;font-size:.86rem;line-height:1.6;user-select:all}
.share-offer-btn{justify-self:start;padding:8px 14px;border-radius:8px;border:1px solid #d97706;background:#fff;color:#92400e;font:inherit;font-weight:700;cursor:pointer}.share-offer-btn.primary{background:#d97706;color:#fff}
.share-offer-qr-opt{display:flex;align-items:center;gap:6px;font-size:.82rem;color:#78350f;cursor:pointer;user-select:none}
.share-offer-bar{height:8px;border-radius:99px;background:#fde68a;overflow:hidden}.share-offer-bar i{display:block;height:100%;background:#d97706}
.share-offer-progress{font-weight:700}.share-offer-code{display:flex;gap:12px;align-items:center;padding:10px;border-radius:8px;background:#fff}.share-offer-code b{font-size:1.4rem;letter-spacing:4px;color:#b45309}
.share-offer-row{display:flex;flex-wrap:wrap;gap:8px}.share-poster-overlay{position:fixed;inset:0;width:100vw;height:100vh;max-width:none;max-height:none;margin:0;border:0;z-index:2147483647;background:#000a;display:grid;place-items:center;padding:16px;box-sizing:border-box}.share-poster-overlay::backdrop{background:#000a}.share-poster-card{max-width:440px;width:100%;max-height:92vh;overflow:auto;background:#fff;border-radius:12px;padding:12px;display:grid;gap:10px;color:#333;font-size:.9rem}.share-poster-card img{width:100%;border-radius:8px;border:1px solid #e5e7eb}.share-poster-actions{display:flex;gap:10px;justify-content:center}
.share-offer-tip{color:#78350f;font-size:.82rem!important}.share-offer-status{color:#15803d;font-size:.85rem!important}`;
  document.head.append(style);

  const start = () => {
    scan(document);
    new MutationObserver((list) => list.forEach((m) => {
      if (m.type === "attributes") { if (m.target.open) scan(m.target); return; }
      m.addedNodes.forEach((n) => { if (n.nodeType === 1) { if (n.matches?.("[data-share-offer]")) mount(n); scan(n); } });
    })).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["open"] });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  window.ShareOffer = {
    refresh: () => loadMine(true),
    getUnlockedCode: () => (cache && cache.unlocked && !cache.used && cache.verifyCode ? String(cache.verifyCode) : ""),
  };
})();

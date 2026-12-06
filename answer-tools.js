// 答题工具箱：做题时随时打开，按学科给不同工具，目标是做题不用找纸笔。
// 计算器（本题数字一键带入 + 计算纸带）、草稿纸、在题上画、朗读，
// 以及化学式量、物理常量与单位换算、地理比例尺/时区、生物遗传图解、历史年代尺。
// app.js 在每道题渲染完后调用 window.AnswerTools.onQuestion(q)。
(function () {
  'use strict';
  const TAPE_KEY = 'x4m-calc-tape-v1';
  const MARK_KEY = 'x4m-stem-marks-v1';
  const OPEN_KEY = 'x4m-tools-open-v1';
  const SUBJECT_NAME = { math: '数学', physics: '物理', chemistry: '化学', english: '英语', chinese: '语文', dili: '地理', shengwu: '生物', lishi: '历史', daode: '道法' };

  let q = null;
  let root = null;
  let open = false;
  let tab = '';
  let markMode = false;
  let calc = { expr: '', result: '', last: '', just: false };
  let lastPointer = 0;
  const pads = new Map(); // 每题草稿：{ strokes }
  let overlay = null; // 在题上画
  try { open = localStorage.getItem(OPEN_KEY) === '1'; } catch { /* ignore */ }

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const readJSON = (key) => { try { const v = JSON.parse(localStorage.getItem(key) || '{}'); return v && typeof v === 'object' ? v : {}; } catch { return {}; } };
  const writeJSON = (key, v) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* full */ } };
  const inPractice = () => document.body.classList.contains('practice');

  function tabsFor(subject) {
    const list = [];
    if (['math', 'physics', 'chemistry', 'dili'].includes(subject)) list.push(['calc', '🧮 计算器']);
    if (subject === 'chemistry') list.push(['chem', '⚗️ 式量']);
    if (subject === 'physics') list.push(['phys', '📏 常量换算']);
    if (subject === 'dili') list.push(['geo', '🌏 比例尺·时区']);
    if (subject === 'shengwu') list.push(['bio', '🧬 遗传图解']);
    if (subject === 'lishi') list.push(['hist', '📜 年代尺']);
    list.push(['pad', '✏️ 草稿纸']);
    if (!['math'].includes(subject)) list.push(['read', '🔊 朗读']);
    if (!list.some(([k]) => k === 'calc')) list.push(['calc', '🧮 计算器']);
    return list;
  }

  // ---------------- 计算器 ----------------
  function calculate(input) {
    const text = String(input || '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/（/g, '(').replace(/）/g, ')').replace(/[,，\s]/g, '').replace(/π/g, 'p');
    if (!text) throw new Error('算式有误');
    let i = 0;
    const peek = () => text[i] || '';
    const eat = (c) => (text.startsWith(c, i) ? ((i += c.length), true) : false);
    function num() {
      const s = i;
      while (/[0-9.]/.test(peek())) i++;
      const raw = text.slice(s, i);
      if (!raw || raw === '.' || (raw.match(/\./g) || []).length > 1) throw new Error('算式有误');
      return Number(raw);
    }
    function primary() {
      if (eat('(')) { const v = addSub(); if (!eat(')')) throw new Error('算式有误'); return v; }
      if (eat('√')) { const v = postfix(); if (v < 0) throw new Error('不能对负数开根号'); return Math.sqrt(v); }
      for (const fn of ['sin', 'cos', 'tan']) {
        if (eat(fn)) {
          const deg = postfix();
          const r = (deg * Math.PI) / 180;
          if (fn === 'tan' && Math.abs(Math.cos(r)) < 1e-12) throw new Error('tan90° 无意义');
          return fn === 'sin' ? Math.sin(r) : fn === 'cos' ? Math.cos(r) : Math.tan(r);
        }
      }
      if (eat('p')) return Math.PI;
      if (/[0-9.]/.test(peek())) return num();
      throw new Error('算式有误');
    }
    function postfix() { let v = primary(); while (eat('%')) v /= 100; return v; }
    function unary() { if (eat('+')) return unary(); if (eat('-')) return -unary(); return postfix(); }
    function power() { const l = unary(); if (eat('^')) return Math.pow(l, power()); return l; }
    function mulDiv() {
      let v = power();
      while (peek() === '*' || peek() === '/') {
        const op = text[i++];
        const r = power();
        if (op === '/' && r === 0) throw new Error('不能除以 0');
        v = op === '*' ? v * r : v / r;
      }
      return v;
    }
    function addSub() {
      let v = mulDiv();
      while (peek() === '+' || peek() === '-') { const op = text[i++]; const r = mulDiv(); v = op === '+' ? v + r : v - r; }
      return v;
    }
    const v = addSub();
    if (i !== text.length || !Number.isFinite(v)) throw new Error('算式有误');
    const rounded = Math.round((v + Number.EPSILON) * 1e10) / 1e10;
    return String(Object.is(rounded, -0) ? 0 : rounded);
  }
  const isNum = (v) => /^-?\d+(\.\d+)?(e[+-]?\d+)?$/i.test(String(v ?? ''));
  const fmt = (v) => { const m = /^(-?)(\d+)(\.\d+)?$/.exec(String(v)); return m ? m[1] + m[2].replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (m[3] || '') : String(v); };
  const circled = (n) => ('①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳'[n] || `(${n + 1})`);

  const NUM_RE = /(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?)(\s?)(%|km\/h|m\/s|kg\/m³|g\/cm³|cm³|dm³|m³|cm²|m²|km|cm|mm|kg|mL|ml|kW·h|kW|Pa|N|J|W|V|A|Ω|℃|°|g|t|m|s|h|L|元|千克|克|米|厘米|千米|秒|分钟|小时|个|只|次|度)?/g;
  function scanNumbers(text) {
    const out = [];
    NUM_RE.lastIndex = 0;
    let m;
    while ((m = NUM_RE.exec(text))) {
      const [full, raw, space, unit = ''] = m;
      const start = m.index;
      const before = text.slice(Math.max(0, start - 1), start);
      const after = text.slice(start + full.length, start + full.length + 3);
      const plain = raw.replace(/,/g, '');
      const n = Number(plain);
      let skip = false;
      if (/[A-Za-z第.\d]/.test(before)) skip = true; // A1、第3题、小数后半截、化学式下标
      if (!unit && Number.isInteger(n) && n >= 1900 && n <= 2100) skip = true; // 年份
      if (/^\s?年/.test(after) && Number.isInteger(n) && n >= 1900) skip = true;
      if (!unit && /^[、．.)）]/.test(after) && Number.isInteger(n) && n < 30) skip = true; // 1、 2. 题号
      if (/[（(]$/.test(before) && /^[）)]/.test(text.slice(start + raw.length, start + raw.length + 1))) skip = true;
      if (/^\s?[月日]/.test(after)) skip = true;
      out.push({ start, end: unit ? start + full.length : start + raw.length, value: unit === '%' ? plain + '%' : plain, label: raw + (unit ? space + unit : ''), skip });
    }
    return out;
  }
  function sourceNodes() {
    return [...document.querySelectorAll('.question-card #questionTitle, .question-card .material, .question-card .national-reading, .question-card .national-source')];
  }
  function questionNumbers() {
    const seen = new Set();
    const list = [];
    for (const node of sourceNodes()) {
      for (const item of scanNumbers(node.textContent || '')) {
        if (item.skip || seen.has(item.label)) continue;
        seen.add(item.label);
        list.push(item);
        if (list.length >= 24) return list;
      }
    }
    return list;
  }
  function markNumbers() {
    for (const node of sourceNodes()) {
      if (node.dataset.calcMarked) continue;
      node.dataset.calcMarked = '1';
      const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
      const texts = [];
      while (walker.nextNode()) {
        const t = walker.currentNode;
        if (t.parentElement?.closest('.calc-num, button, input, textarea, sub, sup, script, style')) continue;
        if (/\d/.test(t.nodeValue || '')) texts.push(t);
      }
      for (const t of texts) {
        const value = t.nodeValue;
        const hits = scanNumbers(value).filter((h) => !h.skip);
        if (!hits.length) continue;
        const frag = document.createDocumentFragment();
        let cur = 0;
        for (const h of hits) {
          if (h.start > cur) frag.append(value.slice(cur, h.start));
          const span = document.createElement('span');
          span.className = 'calc-num';
          span.dataset.calcValue = h.value;
          span.textContent = value.slice(h.start, h.end);
          frag.append(span);
          cur = h.end;
        }
        if (cur < value.length) frag.append(value.slice(cur));
        t.replaceWith(frag);
      }
    }
  }
  function tapes() { return readJSON(TAPE_KEY); }
  function tapeItems() { return (q && tapes()[q.id]?.items) || []; }
  function saveTape(items) {
    if (!q) return;
    const all = tapes();
    if (items.length) all[q.id] = { t: Date.now(), items: items.slice(-30) };
    else delete all[q.id];
    const keys = Object.keys(all);
    if (keys.length > 60) keys.sort((a, b) => (all[a].t || 0) - (all[b].t || 0)).slice(0, keys.length - 60).forEach((k) => delete all[k]);
    writeJSON(TAPE_KEY, all);
  }
  function calcInput() { return root?.querySelector('[data-calc-input]'); }
  function selection() {
    const input = calcInput();
    const len = calc.expr.length;
    return input ? [Math.min(input.selectionStart ?? len, len), Math.min(input.selectionEnd ?? len, len)] : [len, len];
  }
  function setExpr(expr, cursor = expr.length) {
    calc.expr = expr;
    try { calc.result = calc.expr.trim() ? calculate(calc.expr) : ''; } catch (e) { calc.result = e.message; }
    const input = calcInput();
    if (input) {
      input.value = expr;
      try { input.setSelectionRange(cursor, cursor); } catch { /* hidden */ }
      if (cursor >= expr.length) input.scrollLeft = input.scrollWidth;
    }
    showResult();
  }
  function insert(text) {
    if (calc.just && /^[\d.(√πsct]/.test(text)) { calc.just = false; setExpr(text); return; }
    calc.just = false;
    const [s, e] = selection();
    setExpr(calc.expr.slice(0, s) + text + calc.expr.slice(e), s + text.length);
  }
  function backspace() {
    calc.just = false;
    const [s, e] = selection();
    if (s !== e) setExpr(calc.expr.slice(0, s) + calc.expr.slice(e), s);
    else if (s > 0) setExpr(calc.expr.slice(0, s - 1) + calc.expr.slice(s), s - 1);
  }
  function equals() {
    const expr = calc.expr.trim();
    if (!expr) return;
    let r;
    try { r = calculate(expr); } catch (e) { calc.result = e.message; showResult(true); return; }
    if (!(calc.just && expr === calc.last)) saveTape([...tapeItems(), { e: expr, r, l: '' }]);
    calc.last = r;
    calc.just = true;
    setExpr(r);
    renderTape();
  }
  function showResult(shake) {
    const node = root?.querySelector('[data-calc-result]');
    if (!node) return;
    node.className = 'at-calc-result';
    if (!calc.expr.trim()) { node.textContent = calc.last ? `上一步 ${fmt(calc.last)}（按 Ans 带入）` : ''; node.classList.add('pending'); }
    else if (isNum(calc.result)) node.textContent = `= ${fmt(calc.result)}${calc.just ? ' ✓ 已记入纸带' : ''}`;
    else if (calc.result && calc.result !== '算式有误') { node.textContent = calc.result; node.classList.add('error'); }
    else { node.textContent = '算式还没写完…'; node.classList.add('pending'); }
    if (shake) { node.classList.add('shake'); }
  }
  function renderTape() {
    const box = root?.querySelector('[data-tape]');
    if (!box) return;
    const items = tapeItems();
    box.hidden = !items.length;
    box.querySelector('ol').innerHTML = items.map((it, i) => `<li><button type="button" class="at-tape-use" data-at="tape-use" data-value="${esc(it.r)}"><span class="no">${circled(i)}</span>${it.l ? `<span class="lb">${esc(it.l)}</span>` : ''}<span class="ex">${esc(it.e)}</span><b>= ${esc(fmt(it.r))}</b></button><button type="button" class="at-tape-tool" data-at="tape-label" data-i="${i}" aria-label="起名">✎</button><button type="button" class="at-tape-tool" data-at="tape-del" data-i="${i}" aria-label="删除">×</button></li>`).join('');
    const list = box.querySelector('ol');
    list.scrollTop = list.scrollHeight;
  }
  function calcHTML() {
    const nums = questionNumbers();
    const sci = q?.subject === 'math' || q?.subject === 'physics';
    const keys = [
      ['clear', '清零', 'tool'], ['back', '退格', 'tool'], ['v:(', '(', 'tool'], ['v:)', ')', 'tool'], ['v:÷', '÷', 'op'],
      [sci ? 'v:√' : 'v:√', '√', 'tool'], ['v:7', '7'], ['v:8', '8'], ['v:9', '9'], ['v:×', '×', 'op'],
      [sci ? 'v:^2' : 'v:^2', 'x²', 'tool'], ['v:4', '4'], ['v:5', '5'], ['v:6', '6'], ['v:-', '−', 'op'],
      ['v:^', 'xʸ', 'tool'], ['v:1', '1'], ['v:2', '2'], ['v:3', '3'], ['v:+', '+', 'op'],
      ['v:%', '%', 'tool'], ['v:0', '0', 'zero'], ['v:.', '.'], ['eq', '=', 'eq'],
    ];
    return `
      ${nums.length ? `<div class="at-chips"><span>本题数字</span><div>${nums.map((n) => `<button type="button" class="at-chip" data-at="chip" data-value="${esc(n.value)}">${esc(n.label)}</button>`).join('')}</div></div>` : ''}
      <div class="at-tape" data-tape hidden><div class="at-tape-head"><span>计算纸带 · 点结果带入下一步</span><button type="button" data-at="tape-clear">清空本题</button></div><ol></ol></div>
      <div class="at-display"><input data-calc-input inputmode="none" autocomplete="off" spellcheck="false" aria-label="算式" placeholder="输入算式，或点题干里的数字"><div class="at-calc-result" data-calc-result></div></div>
      <div class="at-extra">
        <button type="button" class="at-key at-mini" data-at="ans">Ans</button>
        ${sci ? '<button type="button" class="at-key at-mini" data-at="v:π">π</button><button type="button" class="at-key at-mini" data-at="v:sin">sin</button><button type="button" class="at-key at-mini" data-at="v:cos">cos</button><button type="button" class="at-key at-mini" data-at="v:tan">tan</button><span class="at-note">三角函数按角度</span>' : ''}
      </div>
      <div class="at-grid">${keys.map(([act, label, cls = 'num']) => `<button type="button" class="at-key k-${cls}" data-at="${esc(act)}">${label}</button>`).join('')}</div>`;
  }
  function wireCalc() {
    const input = calcInput();
    if (!input) return;
    input.value = calc.expr;
    input.addEventListener('input', () => { calc.just = false; calc.expr = input.value; try { calc.result = calc.expr.trim() ? calculate(calc.expr) : ''; } catch (e) { calc.result = e.message; } showResult(); });
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); equals(); } if (e.key === 'Escape') setOpen(false); });
    showResult();
    renderTape();
    markNumbers();
  }

  // ---------------- 草稿纸 / 在题上画 ----------------
  function makeCanvas(canvas, store, color) {
    const ctx = canvas.getContext('2d');
    const state = { color: color || '#1e293b', erase: false };
    function size() {
      const r = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      redraw();
    }
    function redraw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of store.strokes) drawStroke(s);
    }
    function drawStroke(s) {
      if (!s.pts.length) return;
      ctx.save();
      ctx.globalCompositeOperation = s.erase ? 'destination-out' : 'source-over';
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.erase ? 18 : 2.4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(s.pts[0][0], s.pts[0][1]);
      for (const [x, y] of s.pts.slice(1)) ctx.lineTo(x, y);
      if (s.pts.length === 1) ctx.lineTo(s.pts[0][0] + 0.1, s.pts[0][1]);
      ctx.stroke();
      ctx.restore();
    }
    let cur = null;
    const pt = (e) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      canvas.setPointerCapture?.(e.pointerId);
      cur = { color: state.color, erase: state.erase, pts: [pt(e)] };
      store.strokes.push(cur);
      drawStroke(cur);
    });
    canvas.addEventListener('pointermove', (e) => { if (!cur) return; e.preventDefault(); cur.pts.push(pt(e)); drawStroke({ ...cur, pts: cur.pts.slice(-2) }); });
    const end = () => { cur = null; };
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
    size();
    return {
      size,
      setColor(c) { state.color = c; state.erase = false; },
      setErase() { state.erase = true; },
      undo() { store.strokes.pop(); redraw(); },
      clear() { store.strokes.length = 0; redraw(); },
    };
  }
  function padStore() {
    const key = q?.id || 'misc';
    if (!pads.has(key)) pads.set(key, { strokes: [] });
    return pads.get(key);
  }
  const PEN_BAR = (scope) => `<div class="at-pen" data-scope="${scope}">
    <button type="button" class="on" data-at="pen" data-color="#1e293b" aria-label="黑笔"><i style="background:#1e293b"></i></button>
    <button type="button" data-at="pen" data-color="#dc2626" aria-label="红笔"><i style="background:#dc2626"></i></button>
    <button type="button" data-at="pen" data-color="#2563eb" aria-label="蓝笔"><i style="background:#2563eb"></i></button>
    <button type="button" data-at="erase">橡皮</button>
    <button type="button" data-at="undo">撤销</button>
    <button type="button" data-at="clear-pad">清空</button>
  </div>`;
  let padCtl = null;
  function padHTML() {
    return `${PEN_BAR('pad')}<canvas class="at-pad" data-pad aria-label="草稿纸，用手指或鼠标写"></canvas>
      <p class="at-note">每道题一张草稿纸，换题自动换新、回来还在（刷新页面后清空）。要在题目、配图上直接画，点上方「在题上画」。</p>`;
  }
  function toggleOverlay(force) {
    const card = document.querySelector('.question-card');
    const on = force ?? !overlay;
    if (!on || !card) {
      overlay?.wrap.remove();
      overlay = null;
      document.body.classList.remove('at-drawing');
      syncToolbar();
      return;
    }
    if (overlay) return;
    const wrap = document.createElement('div');
    wrap.className = 'at-overlay';
    wrap.innerHTML = `<div class="at-overlay-bar">${PEN_BAR('overlay')}<button type="button" class="btn primary" data-at="overlay-done">画完了</button></div><canvas></canvas>`;
    card.style.position = 'relative';
    card.appendChild(wrap);
    const store = { strokes: [] };
    const ctl = makeCanvas(wrap.querySelector('canvas'), store, '#dc2626');
    wrap.querySelector('[data-color="#dc2626"]').classList.add('on');
    wrap.querySelector('[data-color="#1e293b"]').classList.remove('on');
    overlay = { wrap, ctl };
    wrap.addEventListener('click', onClick);
    document.body.classList.add('at-drawing');
    syncToolbar();
  }

  // ---------------- 朗读 ----------------
  function readHTML() {
    const ok = 'speechSynthesis' in window;
    const en = q?.subject === 'english';
    return ok
      ? `<p class="at-note">${en ? '英文按美式发音朗读，可练听力、跟读。' : '朗读题干和材料，适合古诗文、长材料。'}先在题目里选中一段文字，就只读选中的部分。</p>
        <div class="at-row"><button type="button" class="btn primary" data-at="speak">▶ 朗读${en ? '' : '题目'}</button><button type="button" class="btn" data-at="speak-slow">🐢 慢速读</button><button type="button" class="btn" data-at="speak-stop">■ 停止</button></div>`
      : '<p class="at-note">这个浏览器不支持朗读，换用手机自带浏览器或 Chrome 试试。</p>';
  }
  let lastSelection = '';
  document.addEventListener('selectionchange', () => {
    const s = String(window.getSelection?.() || '').trim();
    if (s && document.querySelector('.question-card')?.contains(window.getSelection().anchorNode)) lastSelection = s;
  });
  function speak(rate) {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const text = lastSelection || sourceNodes().map((n) => n.innerText || n.textContent || '').join('\n') + '\n' + [...document.querySelectorAll('.question-card .opt-text')].map((n, i) => `${'ABCDEFG'[i]}. ${n.textContent}`).join('\n');
    lastSelection = '';
    const u = new SpeechSynthesisUtterance(text.slice(0, 3000));
    u.lang = q?.subject === 'english' ? 'en-US' : 'zh-CN';
    u.rate = rate;
    const voice = speechSynthesis.getVoices().find((v) => v.lang.replace('_', '-').startsWith(u.lang));
    if (voice) u.voice = voice;
    speechSynthesis.speak(u);
  }

  // ---------------- 化学：相对分子质量 ----------------
  const ATOMIC = { H: 1, He: 4, Li: 7, Be: 9, B: 11, C: 12, N: 14, O: 16, F: 19, Ne: 20, Na: 23, Mg: 24, Al: 27, Si: 28, P: 31, S: 32, Cl: 35.5, Ar: 40, K: 39, Ca: 40, Ti: 48, Cr: 52, Mn: 55, Fe: 56, Co: 59, Ni: 59, Cu: 64, Zn: 65, Br: 80, Ag: 108, Sn: 119, I: 127, Ba: 137, W: 184, Pt: 195, Au: 197, Hg: 201, Pb: 207 };
  const COMMON_ATOMS = ['H', 'C', 'N', 'O', 'Na', 'Mg', 'Al', 'S', 'Cl', 'K', 'Ca', 'Mn', 'Fe', 'Cu', 'Zn', 'Ag', 'Ba'];
  function parseFormula(input) {
    const text = String(input || '').replace(/\s/g, '').replace(/[₀-₉]/g, (d) => String('₀₁₂₃₄₅₆₇₈₉'.indexOf(d))).replace(/[·•.*]/g, '·');
    if (!text) throw new Error('请输入化学式');
    const total = {};
    for (const part of text.split('·')) {
      const m = /^(\d*)(.*)$/.exec(part);
      const coef = m[1] ? Number(m[1]) : 1;
      let i = 0;
      const s = m[2];
      function group() {
        const counts = {};
        while (i < s.length && s[i] !== ')' && s[i] !== ']') {
          let sub;
          if (s[i] === '(' || s[i] === '[') { i++; sub = group(); if (s[i] !== ')' && s[i] !== ']') throw new Error('括号没配对'); i++; }
          else {
            const em = /^[A-Z][a-z]?/.exec(s.slice(i));
            if (!em) throw new Error(`看不懂“${s[i]}”，元素符号首字母要大写`);
            if (!(em[0] in ATOMIC)) throw new Error(`没有元素 ${em[0]}`);
            i += em[0].length;
            sub = { [em[0]]: 1 };
          }
          const nm = /^\d+/.exec(s.slice(i));
          const n = nm ? Number(nm[0]) : 1;
          if (nm) i += nm[0].length;
          for (const [k, v] of Object.entries(sub)) counts[k] = (counts[k] || 0) + v * n;
        }
        return counts;
      }
      const counts = group();
      if (i !== s.length) throw new Error('括号没配对');
      for (const [k, v] of Object.entries(counts)) total[k] = (total[k] || 0) + v * coef;
    }
    const mr = Object.entries(total).reduce((sum, [k, v]) => sum + ATOMIC[k] * v, 0);
    return { total, mr: Math.round(mr * 100) / 100 };
  }
  function chemHTML() {
    return `<label class="at-field">化学式 <input data-chem inputmode="text" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="如 CaCO3、Ca(OH)2、CuSO4·5H2O" value="${esc(chemValue)}"></label>
      <div class="at-chem-out" data-chem-out></div>
      <p class="at-note">常用相对原子质量（点一下带入计算器）：</p>
      <div class="at-atoms">${COMMON_ATOMS.map((k) => `<button type="button" data-at="atom" data-value="${ATOMIC[k]}"><b>${k}</b>${ATOMIC[k]}</button>`).join('')}</div>`;
  }
  let chemValue = '';
  function renderChem() {
    const out = root?.querySelector('[data-chem-out]');
    if (!out) return;
    if (!chemValue.trim()) { out.innerHTML = '<span class="at-note">输入后立刻算出相对分子质量和各元素质量分数。</span>'; return; }
    try {
      const { total, mr } = parseFormula(chemValue);
      const rows = Object.entries(total).map(([k, n]) => {
        const part = ATOMIC[k] * n;
        return `<tr><td>${k}</td><td>${ATOMIC[k]} × ${n} = ${Math.round(part * 100) / 100}</td><td>${(Math.round((part / mr) * 10000) / 100).toFixed(2)}%</td></tr>`;
      }).join('');
      out.innerHTML = `<p class="at-big">Mr = <b>${mr}</b> <button type="button" class="at-mini" data-at="to-calc" data-value="${mr}">带入计算器</button></p><table class="at-table"><tr><th>元素</th><th>相对原子质量 × 个数</th><th>质量分数</th></tr>${rows}</table>`;
    } catch (e) { out.innerHTML = `<span class="at-err">${esc(e.message)}</span>`; }
  }

  // ---------------- 物理：常量 + 单位换算 ----------------
  const PHYS_CONST = [
    ['g', '10 N/kg（题目没说时）', '10'], ['水的密度', '1.0×10³ kg/m³ = 1 g/cm³', '1000'], ['水的比热容', '4.2×10³ J/(kg·℃)', '4200'],
    ['声速（15℃空气）', '340 m/s', '340'], ['光速', '3×10⁸ m/s', '300000000'], ['1 标准大气压', '1.013×10⁵ Pa（约 760 mmHg）', '101300'],
    ['家庭电路电压', '220 V', '220'], ['一节干电池', '1.5 V', '1.5'], ['安全电压', '不高于 36 V', '36'], ['1 kW·h', '3.6×10⁶ J', '3600000'],
  ];
  const UNITS = {
    速度: [['m/s', 1], ['km/h', 1 / 3.6]],
    长度: [['km', 1000], ['m', 1], ['dm', 0.1], ['cm', 0.01], ['mm', 0.001], ['μm', 1e-6], ['nm', 1e-9]],
    质量: [['t', 1000], ['kg', 1], ['g', 0.001], ['mg', 1e-6]],
    体积: [['m³', 1], ['dm³ (L)', 1e-3], ['cm³ (mL)', 1e-6]],
    面积: [['m²', 1], ['dm²', 0.01], ['cm²', 1e-4], ['mm²', 1e-6]],
    密度: [['kg/m³', 1], ['g/cm³', 1000]],
    压强: [['Pa', 1], ['kPa', 1000], ['MPa', 1e6], ['标准大气压', 101300]],
    能量: [['J', 1], ['kJ', 1000], ['kW·h（度）', 3.6e6]],
    功率: [['W', 1], ['kW', 1000], ['MW', 1e6]],
    时间: [['h', 3600], ['min', 60], ['s', 1]],
    电流: [['A', 1], ['mA', 1e-3], ['μA', 1e-6]],
    电压: [['kV', 1000], ['V', 1], ['mV', 1e-3]],
    电阻: [['MΩ', 1e6], ['kΩ', 1000], ['Ω', 1]],
  };
  let unitCat = '速度';
  function physHTML() {
    const list = UNITS[unitCat];
    return `<p class="at-sub">单位换算</p>
      <div class="at-row"><select data-unit-cat>${Object.keys(UNITS).map((k) => `<option ${k === unitCat ? 'selected' : ''}>${k}</option>`).join('')}</select></div>
      <div class="at-row at-conv"><input data-unit-v inputmode="decimal" value="1"><select data-unit-from>${list.map(([u], i) => `<option value="${i}" ${i === 0 ? 'selected' : ''}>${u}</option>`).join('')}</select><span>=</span><b data-unit-out></b><select data-unit-to>${list.map(([u], i) => `<option value="${i}" ${i === 1 ? 'selected' : ''}>${u}</option>`).join('')}</select></div>
      <p class="at-sub">常用物理量（点一下带入计算器）</p>
      <div class="at-consts">${PHYS_CONST.map(([n, d, v]) => `<button type="button" data-at="to-calc" data-value="${v}"><b>${n}</b><span>${d}</span></button>`).join('')}</div>`;
  }
  function sci(v) {
    if (!Number.isFinite(v)) return '—';
    if (v !== 0 && (Math.abs(v) >= 1e7 || Math.abs(v) < 1e-4)) { const e = Math.floor(Math.log10(Math.abs(v))); return `${Math.round((v / 10 ** e) * 1000) / 1000}×10^${e}`; }
    return String(Math.round(v * 1e8) / 1e8);
  }
  function renderUnit() {
    const out = root?.querySelector('[data-unit-out]');
    if (!out) return;
    const list = UNITS[unitCat];
    const v = Number(root.querySelector('[data-unit-v]').value);
    const from = list[Number(root.querySelector('[data-unit-from]').value)][1];
    const to = list[Number(root.querySelector('[data-unit-to]').value)][1];
    out.textContent = sci((v * from) / to);
  }

  // ---------------- 地理：比例尺 + 时区 ----------------
  function geoHTML() {
    return `<p class="at-sub">比例尺：实际距离 = 图上距离 ÷ 比例尺</p>
      <div class="at-row at-conv">图上 <input data-geo-d inputmode="decimal" value="3"> cm，比例尺 1 : <input data-geo-s inputmode="numeric" value="1000000"></div>
      <p class="at-big" data-geo-out></p>
      <p class="at-sub">地方时：经度每差 15°，时间差 1 小时（东早西晚，东加西减）</p>
      <div class="at-row at-conv">已知地经度 <input data-geo-l1 inputmode="decimal" value="120"> <select data-geo-e1><option value="1">°E</option><option value="-1">°W</option></select> 时间 <input data-geo-t type="time" value="08:00"></div>
      <div class="at-row at-conv">所求地经度 <input data-geo-l2 inputmode="decimal" value="0"> <select data-geo-e2><option value="1">°E</option><option value="-1">°W</option></select></div>
      <p class="at-big" data-geo-time></p>`;
  }
  function renderGeo() {
    const box = root?.querySelector('[data-geo-out]');
    if (!box) return;
    const d = Number(root.querySelector('[data-geo-d]').value);
    const s = Number(root.querySelector('[data-geo-s]').value);
    const km = (d * s) / 100000;
    box.innerHTML = Number.isFinite(km) && s > 0 ? `实际距离 ≈ <b>${sci(km)}</b> km（${sci(km * 1000)} m）` : '—';
    const l1 = Number(root.querySelector('[data-geo-l1]').value) * Number(root.querySelector('[data-geo-e1]').value);
    const l2 = Number(root.querySelector('[data-geo-l2]').value) * Number(root.querySelector('[data-geo-e2]').value);
    const [h, m] = String(root.querySelector('[data-geo-t]').value || '0:0').split(':').map(Number);
    const diffMin = ((l2 - l1) / 15) * 60;
    let total = h * 60 + m + diffMin;
    let dayNote = '';
    if (total < 0) { total += 1440; dayNote = '（前一天）'; } else if (total >= 1440) { total -= 1440; dayNote = '（后一天）'; }
    const hh = Math.floor(total / 60);
    const mm = Math.round(total - hh * 60);
    root.querySelector('[data-geo-time]').innerHTML = Number.isFinite(total) ? `所求地地方时 <b>${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}</b>${dayNote}，相差 ${sci(Math.abs(diffMin) / 60)} 小时` : '—';
  }

  // ---------------- 生物：遗传图解 ----------------
  function bioHTML() {
    return `<p class="at-sub">一对基因的遗传（大写=显性，小写=隐性）</p>
      <div class="at-row at-conv">亲本 <input data-bio-a value="Aa" maxlength="2" autocapitalize="off"> × <input data-bio-b value="Aa" maxlength="2" autocapitalize="off"></div>
      <div data-bio-out></div>`;
  }
  function renderBio() {
    const out = root?.querySelector('[data-bio-out]');
    if (!out) return;
    const a = root.querySelector('[data-bio-a]').value.trim();
    const b = root.querySelector('[data-bio-b]').value.trim();
    const ok = (g) => /^[A-Za-z]{2}$/.test(g) && g[0].toLowerCase() === g[1].toLowerCase();
    if (!ok(a) || !ok(b) || a[0].toLowerCase() !== b[0].toLowerCase()) { out.innerHTML = '<span class="at-err">请输入同一对基因，如 Aa、AA、aa。</span>'; return; }
    const norm = (x, y) => (x === x.toUpperCase() ? x + y : y === y.toUpperCase() ? y + x : x + y);
    const kids = [];
    for (const x of a) for (const y of b) kids.push(norm(x, y));
    const count = {};
    kids.forEach((k) => (count[k] = (count[k] || 0) + 1));
    const dom = kids.filter((k) => /[A-Z]/.test(k)).length;
    const grid = `<table class="at-table at-punnett"><tr><th>${esc(a)} ╲ ${esc(b)}</th>${[...b].map((y) => `<th>${y}</th>`).join('')}</tr>${[...a].map((x) => `<tr><th>${x}</th>${[...b].map((y) => `<td>${norm(x, y)}</td>`).join('')}</tr>`).join('')}</table>`;
    out.innerHTML = `${grid}<p class="at-big">基因组成：${Object.entries(count).map(([k, n]) => `${k} ${n}/4`).join('，')}</p>
      <p class="at-big">性状：显性 <b>${dom}/4（${dom * 25}%）</b>，隐性 <b>${4 - dom}/4（${(4 - dom) * 25}%）</b></p>
      <p class="at-note">隐性性状的个体基因组成一定是两个小写（如 aa）；生男生女的概率各为 1/2。</p>`;
  }

  // ---------------- 历史：年代尺 ----------------
  function histHTML() {
    return `<p class="at-sub">公元前请填负数，例如 -221 表示公元前 221 年</p>
      <div class="at-row at-conv">年份 <input data-h-a inputmode="numeric" value="1840"> 与 <input data-h-b inputmode="numeric" value="1949"></div>
      <div data-h-out></div>`;
  }
  function yearText(y) { return y < 0 ? `公元前 ${-y} 年` : `公元 ${y} 年`; }
  function centuryText(y) {
    if (y === 0) return '没有公元 0 年';
    if (y < 0) { const c = Math.ceil(-y / 100); const within = (-y - 1) % 100; return `公元前 ${c} 世纪（${within < 30 ? '前期' : within < 70 ? '中期' : '后期'}）`; }
    const c = Math.ceil(y / 100);
    const decade = Math.floor((y % 100) / 10) * 10;
    return `${c} 世纪${y % 100 === 0 ? '' : `${decade === 0 ? '初' : ` ${decade} 年代`}`}`;
  }
  function renderHist() {
    const out = root?.querySelector('[data-h-out]');
    if (!out) return;
    const a = Number(root.querySelector('[data-h-a]').value);
    const b = Number(root.querySelector('[data-h-b]').value);
    const now = new Date().getFullYear();
    const span = (x, y) => (x < 0 && y > 0 ? y - x - 1 : y - x); // 没有公元 0 年
    const line = (y) => (Number.isInteger(y) && y !== 0 ? `<li><b>${yearText(y)}</b>：${centuryText(y)}，距今 ${span(y, now)} 年</li>` : '');
    out.innerHTML = `<ul class="at-list">${line(a)}${line(b)}</ul>${Number.isInteger(a) && Number.isInteger(b) && a && b ? `<p class="at-big">两者相隔 <b>${Math.abs(span(Math.min(a, b), Math.max(a, b)))}</b> 年</p>` : ''}
      <p class="at-note">计算跨公元前后的年数要减 1（没有公元 0 年）；1901–2000 年是 20 世纪。</p>`;
  }

  // ---------------- 题干划重点 ----------------
  // 划重点按句子编号保存：先把计算器加的数字下划线拆掉，保证每次切句结果一致
  function unwrapNumbers(node) {
    if (!node.dataset.calcMarked) return;
    node.querySelectorAll('.calc-num').forEach((s) => s.replaceWith(s.textContent));
    node.normalize();
    delete node.dataset.calcMarked;
  }
  function applyMarks() {
    if (!q) return;
    const marks = new Set(readJSON(MARK_KEY)[q.id] || []);
    const nodes = sourceNodes().filter((n) => !n.closest('.national-source'));
    nodes.forEach((n) => n.classList.toggle('mark-mode', markMode));
    if (!markMode && !marks.size) return;
    nodes.forEach((n) => { if (!n.dataset.marked) unwrapNumbers(n); });
    let idx = 0;
    for (const node of nodes) {
      if (node.dataset.marked) { idx += node.querySelectorAll('.stem-clause').length; continue; }
      node.dataset.marked = '1';
      const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
      const texts = [];
      while (walker.nextNode()) {
        const t = walker.currentNode;
        if (t.parentElement?.closest('table, button, input, textarea, .material-label')) continue;
        if ((t.nodeValue || '').trim()) texts.push(t);
      }
      for (const t of texts) {
        const pieces = t.nodeValue.match(/[^，。；：！？,;:!?\n]+[，。；：！？,;:!?]*|[，。；：！？,;:!?\n]+/g) || [];
        const frag = document.createDocumentFragment();
        for (const p of pieces) {
          if (!p.trim() || /^[，。；：！？,;:!?\s]+$/.test(p)) { frag.append(p); continue; }
          const span = document.createElement('span');
          span.className = 'stem-clause' + (marks.has(idx) ? ' marked' : '');
          span.dataset.ci = String(idx++);
          span.textContent = p;
          frag.append(span);
        }
        t.replaceWith(frag);
      }
    }
  }
  function toggleClause(span) {
    const all = readJSON(MARK_KEY);
    const set = new Set(all[q.id] || []);
    const i = Number(span.dataset.ci);
    if (set.has(i)) set.delete(i); else set.add(i);
    if (set.size) all[q.id] = [...set]; else delete all[q.id];
    const keys = Object.keys(all);
    if (keys.length > 500) keys.slice(0, keys.length - 500).forEach((k) => delete all[k]);
    writeJSON(MARK_KEY, all);
    span.classList.toggle('marked', set.has(i));
  }

  // ---------------- 面板 ----------------
  function ensureRoot() {
    if (root) return root;
    root = document.createElement('div');
    root.id = 'answerTools';
    root.innerHTML = '<button type="button" class="at-fab" data-at="open" aria-label="打开答题工具箱"><span aria-hidden="true">🧰</span>工具箱</button><section class="at-panel" aria-label="答题工具箱" hidden></section>';
    document.body.appendChild(root);
    root.addEventListener('pointerdown', (e) => {
      const key = e.target.closest('.at-key');
      if (!key || (typeof e.button === 'number' && e.button !== 0)) return;
      e.preventDefault();
      lastPointer = Date.now();
      key.classList.add('pressed');
      setTimeout(() => key.classList.remove('pressed'), 110);
      try { if (e.pointerType === 'touch') navigator.vibrate?.(5); } catch { /* unsupported */ }
      act(key.dataset.at, key);
    });
    root.addEventListener('click', onClick);
    root.addEventListener('input', onInput);
    root.addEventListener('change', onInput);
    return root;
  }
  function onClick(e) {
    const t = e.target.closest('[data-at]');
    if (!t) return;
    if (t.classList.contains('at-key') && Date.now() - lastPointer < 800) return;
    act(t.dataset.at, t);
  }
  function onInput(e) {
    const t = e.target;
    if (t.matches('[data-chem]')) { chemValue = t.value; renderChem(); }
    else if (t.matches('[data-unit-cat]')) { unitCat = t.value; renderPanel(); }
    else if (t.closest('.at-conv') && root.querySelector('[data-unit-out]')) renderUnit();
    else if (t.closest('.at-conv') && root.querySelector('[data-geo-out]')) renderGeo();
    else if (t.matches('[data-bio-a], [data-bio-b]')) renderBio();
    else if (t.matches('[data-h-a], [data-h-b]')) renderHist();
  }
  function act(a, t) {
    if (a === 'open') return setOpen(true);
    if (a === 'close') return setOpen(false);
    if (a === 'tab') { tab = t.dataset.tab; renderPanel(); return; }
    if (a === 'overlay') { setOpen(false); toggleOverlay(true); return; }
    if (a === 'overlay-done') return toggleOverlay(false);
    if (a?.startsWith('v:')) return insert(a.slice(2));
    if (a === 'clear') { calc.just = false; setExpr(''); return; }
    if (a === 'back') return backspace();
    if (a === 'eq') return equals();
    if (a === 'ans') { if (calc.last) insert(calc.last); return; }
    if (a === 'chip' || a === 'tape-use' || a === 'atom') { insert(t.dataset.value); flash(t); return; }
    if (a === 'to-calc') { tab = 'calc'; renderPanel(); insert(t.dataset.value); return; }
    if (a === 'tape-clear') { saveTape([]); renderTape(); return; }
    if (a === 'tape-del' || a === 'tape-label') {
      const items = tapeItems();
      const i = Number(t.dataset.i);
      if (!items[i]) return;
      if (a === 'tape-del') items.splice(i, 1);
      else { const l = prompt('给这一步起个名字（如：路程、质量分数）', items[i].l || ''); if (l === null) return; items[i].l = l.trim().slice(0, 10); }
      saveTape(items);
      renderTape();
      return;
    }
    const scope = t.closest('[data-scope]')?.dataset.scope;
    const ctl = scope === 'overlay' ? overlay?.ctl : padCtl;
    if (a === 'pen' && ctl) { ctl.setColor(t.dataset.color); t.parentElement.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === t)); return; }
    if (a === 'erase' && ctl) { ctl.setErase(); t.parentElement.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === t)); return; }
    if (a === 'undo' && ctl) return ctl.undo();
    if (a === 'clear-pad' && ctl) return ctl.clear();
    if (a === 'speak') return speak(q?.subject === 'english' ? 0.9 : 1);
    if (a === 'speak-slow') return speak(0.65);
    if (a === 'speak-stop') { speechSynthesis?.cancel(); return; }
  }
  function flash(node) { node.classList.remove('flash'); void node.offsetWidth; node.classList.add('flash'); }
  function setOpen(v) {
    open = Boolean(v);
    try { localStorage.setItem(OPEN_KEY, open ? '1' : '0'); } catch { /* ignore */ }
    if (!open && 'speechSynthesis' in window) speechSynthesis.cancel();
    sync();
    if (open && tab === 'calc' && matchMedia?.('(pointer: fine)').matches) calcInput()?.focus({ preventScroll: true });
  }
  function renderPanel() {
    const panel = root.querySelector('.at-panel');
    const list = tabsFor(q?.subject);
    if (!list.some(([k]) => k === tab)) tab = list[0][0];
    panel.innerHTML = `
      <div class="at-head"><strong>🧰 ${esc(SUBJECT_NAME[q?.subject] || '')}答题工具箱</strong><button type="button" class="at-close" data-at="overlay" title="直接在题目和配图上写写画画">✍️ 在题上画</button><button type="button" class="at-close" data-at="close" aria-label="收起工具箱">收起 ▾</button></div>
      <div class="at-tabs" role="tablist">${list.map(([k, label]) => `<button type="button" role="tab" aria-selected="${k === tab}" class="${k === tab ? 'on' : ''}" data-at="tab" data-tab="${k}">${label}</button>`).join('')}</div>
      <div class="at-body">${tab === 'calc' ? calcHTML() : tab === 'pad' ? padHTML() : tab === 'read' ? readHTML() : tab === 'chem' ? chemHTML() : tab === 'phys' ? physHTML() : tab === 'geo' ? geoHTML() : tab === 'bio' ? bioHTML() : tab === 'hist' ? histHTML() : ''}</div>`;
    padCtl = null;
    if (tab === 'calc') wireCalc();
    if (tab === 'pad') padCtl = makeCanvas(panel.querySelector('[data-pad]'), padStore());
    if (tab === 'chem') renderChem();
    if (tab === 'phys') renderUnit();
    if (tab === 'geo') renderGeo();
    if (tab === 'bio') renderBio();
    if (tab === 'hist') renderHist();
    spaceForPanel();
  }
  function spaceForPanel() {
    const panel = root?.querySelector('.at-panel');
    const h = open && panel && !panel.hidden ? Math.ceil(panel.getBoundingClientRect().height) : 0;
    document.documentElement.style.setProperty('--at-space', `${h}px`);
  }
  function syncToolbar() {
    const bar = document.querySelector('.question-card .question-tools');
    if (!bar || !q) return;
    let mark = bar.querySelector('[data-at-mark]');
    let tools = bar.querySelector('[data-at-tools]');
    if (!mark) {
      mark = document.createElement('button');
      mark.type = 'button';
      mark.className = 'btn text-button';
      mark.dataset.atMark = '1';
      mark.addEventListener('click', () => { markMode = !markMode; applyMarks(); if (open && tab === 'calc') markNumbers(); syncToolbar(); });
      tools = document.createElement('button');
      tools.type = 'button';
      tools.className = 'btn text-button';
      tools.dataset.atTools = '1';
      tools.addEventListener('click', () => setOpen(!open));
      bar.append(mark, tools);
    }
    mark.innerHTML = markMode ? '🖍 划完了' : '🖍 划重点';
    mark.setAttribute('aria-pressed', String(markMode));
    tools.innerHTML = open ? '🧰 收起工具' : '🧰 工具箱';
    tools.setAttribute('aria-pressed', String(open));
    let tip = document.querySelector('.question-card [data-mark-tip]');
    if (markMode && !tip) {
      tip = document.createElement('p');
      tip.className = 'mark-tip';
      tip.dataset.markTip = '1';
      tip.textContent = '🖍 点题目里的句子标黄，再点一次取消；标记保存在本机。';
      document.querySelector('.question-card .question-meta')?.after(tip);
    } else if (!markMode && tip) tip.remove();
  }
  function sync() {
    ensureRoot();
    const show = inPractice() && q && document.querySelector('.question-card');
    root.hidden = !show;
    const panel = root.querySelector('.at-panel');
    const fab = root.querySelector('.at-fab');
    document.body.classList.toggle('at-open', Boolean(show && open));
    if (!show) { panel.hidden = true; spaceForPanel(); if (overlay) toggleOverlay(false); return; }
    fab.hidden = open || Boolean(overlay);
    panel.hidden = !open;
    if (open) renderPanel(); else spaceForPanel();
    syncToolbar();
  }

  // 题目里的点击：划重点模式下标句子；工具箱的计算器开着时点数字带入
  document.addEventListener('click', (e) => {
    if (!inPractice() || !q) return;
    const clause = e.target.closest?.('.stem-clause');
    if (clause && markMode) { toggleClause(clause); return; }
    const num = e.target.closest?.('.calc-num');
    if (num && open && tab === 'calc') { insert(num.dataset.calcValue); flash(num); }
  });

  // 离开刷题页（返回首页等）时自动收起
  new MutationObserver(() => { if (!inPractice()) sync(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });

  window.AnswerTools = {
    onQuestion(question) {
      const changed = question?.id !== q?.id;
      q = question || null;
      if (changed) {
        calc = { expr: '', result: '', last: calc.last, just: false };
        if (overlay) toggleOverlay(false);
        lastSelection = '';
      }
      applyMarks();
      sync();
    },
    toggle() { if (inPractice() && q) setOpen(!open); },
    close() { if (open) { setOpen(false); return true; } if (overlay) { toggleOverlay(false); return true; } return false; },
    isOpen() { return open || Boolean(overlay); },
    calcActive() { return open && tab === 'calc'; },
    calculate,
    parseFormula,
    scanNumbers,
  };
})();

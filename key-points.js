'use strict';

const subjectInfo = {
  yuwen: { name: '语文', icon: 'book-open' },
  yingyu: { name: '英语', icon: 'notebook-pen' },
  math: { name: '数学', icon: 'target' },
  daode: { name: '道法', icon: 'scale' },
  lishi: { name: '历史', icon: 'landmark' },
  dili: { name: '地理', icon: 'compass' },
  shengwu: { name: '生物', icon: 'leaf' },
  physics: { name: '物理', icon: 'eye' },
};
const stages = {
  '7-up': '七年级上册',
  '7-down': '七年级下册',
  '8-up': '八年级上册',
  '8-down': '八年级下册',
  '9-up': '九年级上册',
  '9-down': '九年级下册',
};
const types = { core: '应知应会', trap: '易错辨析' };
const data = window.XIAOSIMEN_KEY_POINTS || {};
const params = new URLSearchParams(location.search);
let subject = Object.hasOwn(subjectInfo, params.get('subject')) ? params.get('subject') : 'yuwen';
const tabList = document.getElementById('pointSubjects');
const filters = document.getElementById('pointFilters');
const keyword = document.getElementById('pointSearch');
const stageFilter = document.getElementById('pointStage');
const topicFilter = document.getElementById('pointTopic');
const typeFilter = document.getElementById('pointType');
const status = document.getElementById('pointStatus');
const results = document.getElementById('pointResults');

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"]/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;',
  })[character]);
}
function normalize(value) {
  return value.trim().normalize('NFKC').toLowerCase();
}
const stageShort = {
  '7-up': '七上',
  '7-down': '七下',
  '8-up': '八上',
  '8-down': '八下',
  '9-up': '九上',
  '9-down': '九下',
};
const mustBar = document.getElementById('pointMustBar');
const mustBtn = document.getElementById('pointMustBtn');
let mustOnly = params.get('must') === '1';
let reciteMode = false;
let paidAccess = false;
try { paidAccess = localStorage.getItem('xiaosimen_paid') === '1'; } catch {}
void fetch('/api/access/status', { cache: 'no-store' })
  .then(r => (r.ok ? r.json() : null))
  .then(d => { if (d && typeof d.authenticated === 'boolean') paidAccess = d.authenticated; })
  .catch(() => {});

function wrapPtBlank(txt, forPrintBlank) {
  if (forPrintBlank) return ' ____________ ';
  return `<span class="pt-blank" role="button" tabindex="0" aria-label="点击揭晓答案"><span class="mask-inner">${escapeHTML(txt)}</span></span>`;
}

function maskKeywords(text, forPrintBlank = false) {
  const src = String(text ?? '');
  const re = /([“「][^”」\n]{1,64}[”」]|《[^》]{2,14}》|\d{2,4}年|\d+(?:\.\d+)?(?:%|℃|毫米|米|条|项|大)|(?:根本|核心|前提|基础|关键|标志|实质|原则|制度|特征|意义|作用|影响|地位|目标是|本质是|主要是|包括|决定|要求|坚持|体现为|表现为|是)([^，。；、！？（）()\n]{2,14}))/g;
  let out = '';
  let last = 0;
  let m;
  let hits = 0;
  while ((m = re.exec(src)) !== null) {
    hits++;
    if (m[1]) {
      const prefixLen = m[0].length - m[1].length;
      out += escapeHTML(src.slice(last, m.index + prefixLen));
      out += wrapPtBlank(m[1], forPrintBlank);
    } else {
      out += escapeHTML(src.slice(last, m.index));
      out += wrapPtBlank(m[0], forPrintBlank);
    }
    last = m.index + m[0].length;
  }
  if (hits > 0) return out + escapeHTML(src.slice(last));
  const trimmed = src.trim();
  if (trimmed.length < 5) return wrapPtBlank(src, forPrintBlank);
  const tail = src.match(/([^，。；：、！？\n]{4,14})([。；！？]*)$/);
  if (tail) {
    const start = src.length - tail[0].length;
    const keepLen = tail[1].length > 8 ? Math.floor(tail[1].length * 0.35) : 0;
    const maskStart = start + keepLen;
    return escapeHTML(src.slice(0, maskStart)) + wrapPtBlank(tail[1].slice(keepLen), forPrintBlank) + escapeHTML(tail[2]);
  }
  return wrapPtBlank(src, forPrintBlank);
}

function pointHTML(item, sources) {
  const ruleHtml = reciteMode ? maskKeywords(item.reciteRule || item.rule) : escapeHTML(item.rule);
  const pitfallHtml = reciteMode ? maskKeywords(item.pitfall) : escapeHTML(item.pitfall);
  const mnemonicHtml = item.mnemonic
    ? `<div class="point-mnemonic"><b>💡 秒记口诀：</b><span>${reciteMode ? maskKeywords(item.mnemonic) : escapeHTML(item.mnemonic)}</span></div>`
    : '';
  return `<article class="card point-card" aria-labelledby="${escapeHTML(item.id)}">
    <div class="point-meta">
      ${item.must ? '<span class="chip chip-must">⭐ 考前必背</span>' : ''}
      <span class="chip ${item.type === 'trap' ? 'tone-daode' : ''}">${types[item.type]}</span>
      <span class="muted">${escapeHTML(item.topic)}</span>
    </div>
    <h3 id="${escapeHTML(item.id)}">${escapeHTML(item.title)}</h3>
    ${mnemonicHtml}
    <div class="point-detail"><h4>要点</h4><p>${ruleHtml}</p></div>
    <div class="point-detail point-pitfall"><h4>易混点</h4><p>${pitfallHtml}</p></div>
    <details class="point-answer">
      <summary>自测 · ${escapeHTML(item.question)}</summary>
      <p>${escapeHTML(item.answer)}</p>
    </details>
    <details class="point-sources">
      <summary>参考来源</summary>
      ${item.evidence ? `<p>资料定位 · ${escapeHTML(item.evidence)}</p>` : ''}
      <ul>${item.refs.map(ref => {
        const source = sources[ref];
        return source.url
          ? `<li><a href="${escapeHTML(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(source.label)}</a></li>`
          : `<li>${escapeHTML(source.label)}</li>`;
      }).join('')}</ul>
    </details>
  </article>`;
}

const pointSource = (params.get('from') || 'key-points').replace(/[^a-z0-9_-]/gi, '').slice(0, 24) || 'key-points';

function trackPoints(event) {
  try { if (localStorage.getItem('no-track') === '1') return; } catch {}
  void fetch('/api/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event, source: pointSource }),
    keepalive: true,
  }).catch(() => {});
}

function showPointsPrint(title, body, extraAction = "") {
  document.getElementById('ptPrintOverlay')?.remove();
  const overlay = document.createElement('div');
  overlay.id = 'ptPrintOverlay';
  overlay.className = 'pt-print-overlay';
  overlay.innerHTML = `
    <div class="pt-pr-bar no-print">
      <div><b>${title}</b></div>
      <div class="pt-pr-btns">
        ${extraAction}
        <button type="button" class="btn primary" id="ptPrGo">立即打印 / 存 PDF</button>
        <button type="button" class="btn" id="ptPrClose">关闭</button>
      </div>
    </div>
    ${window.X4MPrintHelp?.html() || ''}
    <div class="pt-pr-page">${body}</div>`;
  document.body.appendChild(overlay);
  document.body.classList.add('pt-printing');
  overlay.querySelector('#ptPrClose').addEventListener('click', () => { overlay.remove(); document.body.classList.remove('pt-printing'); });
  overlay.querySelector('#ptPrGo').addEventListener('click', () => window.print());
}

function openPointsPrint(matches, blankMode) {
  if (!matches.length) return;
  trackPoints('recite_print');
  const picked = paidAccess ? matches : matches.slice(0, 5);
  const omitted = matches.length - picked.length;
  const modeLabel = blankMode ? 'A4 挖空默写纸' : 'A4 考前速记单';
  const rowsHtml = picked.map((item, idx) => `
    <div class="pt-pr-item">
      <p class="pt-pr-title"><b>${idx + 1}. ${escapeHTML(item.title)}</b> <small>（${escapeHTML(stages[item.stage] || '')} · ${escapeHTML(item.topic)}）</small></p>
      ${item.mnemonic ? `<p><b>口诀：</b>${blankMode ? maskKeywords(item.mnemonic, true) : escapeHTML(item.mnemonic)}</p>` : ''}
      <p><b>要点：</b>${blankMode ? maskKeywords(item.reciteRule || item.rule, true) : escapeHTML(item.rule)}</p>
      <p><b>易混：</b>${blankMode ? maskKeywords(item.pitfall, true) : escapeHTML(item.pitfall)}</p>
      <p><b>自测：</b>${escapeHTML(item.question)} ${blankMode ? '______________________' : `（答：${escapeHTML(item.answer)}）`}</p>
    </div>`).join('');
  const ansHtml = blankMode ? `<div class="pt-pr-ans"><h2>家长核对参考答案</h2>${picked.map((item, idx) => `<p><b>${idx + 1}. ${escapeHTML(item.title)}：</b>${escapeHTML(item.rule)} ｜ 自测答：<b>${escapeHTML(item.answer)}</b></p>`).join('')}</div>` : '';
  const purchaseLink = !paidAccess && omitted > 0 ? `<a class="btn" href="./?buy=plans&amp;from=${encodeURIComponent(pointSource)}&amp;back=${encodeURIComponent(location.pathname + location.search + location.hash)}&amp;preview=${encodeURIComponent((stages[stageFilter.value] || "") + subjectInfo[subject].name + (topicFilter?.value ? " · " + topicFilter.value : "") + modeLabel)}">开通完整版（打印全部 ${matches.length} 条）</a>` : '';
  showPointsPrint(`${escapeHTML(subjectInfo[subject].name)} · ${modeLabel}（共 ${picked.length} 条）`, `
      ${!paidAccess && omitted > 0 ? `<div class="pt-pr-note">本次筛选可免费预览并打印前 5 条。开通完整版后可打印本次全部 ${matches.length} 条及其他默写纸。</div>` : ''}
      <header class="pt-pr-head">
        <h1>爱丽克丝中考题库 · ${escapeHTML(subjectInfo[subject].name)}${mustOnly ? '考前必背' : ''}${modeLabel}</h1>
        <p>人教版 · 姓名：__________　日期：__________　核对得分：______</p>
      </header>
      ${rowsHtml}
      ${ansHtml}`, purchaseLink);
}

function renderFinalReviewSheet() {
  const sections = window.XIAOSIMEN_FINAL_REVIEW_SHEET || [];
  if (!sections.length) return;
  const sheet = document.getElementById('final-review-sheet');
  const subjects = document.getElementById('finalReviewSubjects');
  const itemList = section => `<ol>${section.items.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ol>`;
  subjects.innerHTML = sections.map((section, index) => `
    <details>
      <summary>${escapeHTML(section.title)}</summary>
      ${itemList(section)}
      <button type="button" class="btn" data-final-print="${index}">打印 ${escapeHTML(section.subject)} A4 速记单</button>
    </details>`).join('');
  subjects.addEventListener('click', event => {
    const button = event.target.closest('[data-final-print]');
    if (!button) return;
    const section = sections[Number(button.dataset.finalPrint)];
    const title = escapeHTML(section.title);
    showPointsPrint(title, `<header class="pt-pr-head"><h1>${title}</h1><p>姓名：__________　日期：__________</p></header>${itemList(section)}`);
  });
  sheet.hidden = false;
  if (location.hash === '#final-review-sheet') sheet.scrollIntoView({ block: 'start' });
}

function updateURL() {
  if (!['http:', 'https:'].includes(location.protocol)) return;
  const query = new URLSearchParams();
  if (params.has('from')) query.set('from', pointSource);
  if (subject !== 'yuwen') query.set('subject', subject);
  if (stageFilter.value) query.set('book', stageFilter.value);
  if (topicFilter?.value) query.set('topic', topicFilter.value);
  if (typeFilter.value) query.set('type', typeFilter.value);
  if (mustOnly) query.set('must', '1');
  const suffix = query.size ? `?${query}` : '';
  const url = `${location.pathname}${suffix}${location.hash}`;
  if (location.search !== suffix) history.replaceState(null, '', url);
}
function renderMustBar() {
  if (!mustBar) return;
  const packs = [];
  for (const [subKey, info] of Object.entries(subjectInfo)) {
    const items = data[subKey]?.items || [];
    for (const [stKey, stLabel] of Object.entries(stageShort)) {
      const cnt = items.filter(it => it.must && it.stage === stKey).length;
      if (cnt > 0) packs.push({ subKey, stKey, label: `${stLabel}${info.name}`, cnt });
    }
  }
  if (!packs.length) { mustBar.hidden = true; return; }
  mustBar.hidden = false;
  mustBar.innerHTML = `<span class="point-must-label">🔥 考前必背直达：</span>` + packs.map(p => {
    const active = mustOnly && subject === p.subKey && stageFilter.value === p.stKey;
    return `<button type="button" class="point-must-pill ${active ? 'is-active' : ''}" data-must-sub="${p.subKey}" data-must-stage="${p.stKey}">⭐ ${escapeHTML(p.label)} (${p.cnt})</button>`;
  }).join('');
}
function syncMustBtn() {
  if (!mustBtn) return;
  const curMustCnt = (data[subject]?.items || []).filter(it => it.must && (!stageFilter.value || it.stage === stageFilter.value)).length;
  mustBtn.setAttribute('aria-pressed', String(mustOnly));
  mustBtn.classList.toggle('is-active', mustOnly);
  mustBtn.textContent = mustOnly
    ? `⭐ 已仅看考前必背 (${curMustCnt})`
    : (curMustCnt > 0 ? `⭐ 只看考前必背 (${curMustCnt})` : '⭐ 只看考前必背');
}
function updateStages(preferred) {
  const available = new Set((data[subject]?.items || []).map(item => item.stage));
  stageFilter.innerHTML = '<option value="">全部册次</option>' + Object.keys(stages)
    .filter(key => available.has(key)).map(key => `<option value="${key}">${stages[key]}</option>`).join('');
  stageFilter.value = available.has(preferred) ? preferred : '';
}
function updateTopics(preferred) {
  if (!topicFilter) return;
  const currentStage = stageFilter.value;
  const items = (data[subject]?.items || []).filter(item => !currentStage || item.stage === currentStage);
  const topics = [];
  for (const item of items) {
    if (item.topic && !topics.includes(item.topic)) topics.push(item.topic);
  }
  topicFilter.innerHTML = '<option value="">全部专题</option>' + topics
    .map(t => `<option value="${escapeHTML(t)}">${escapeHTML(t)}</option>`).join('');
  topicFilter.value = topics.includes(preferred) ? preferred : '';
}
function render() {
  const bank = data[subject];
  if (!bank?.items?.length) {
    status.textContent = `${subjectInfo[subject].name}考点暂未加载。`;
    results.innerHTML = '<div class="card points-empty"><p>刷新页面后再试一次。</p></div>';
    return;
  }
  const words = normalize(keyword.value).split(/\s+/).filter(Boolean);
  const currentStage = stageFilter.value;
  const currentTopic = topicFilter ? topicFilter.value : '';
  const currentType = typeFilter.value;
  const matches = bank.items.filter(item => {
    if (mustOnly && !item.must) return false;
    if ((currentStage && item.stage !== currentStage) || (currentTopic && item.topic !== currentTopic) || (currentType && item.type !== currentType)) return false;
    if (!words.length) return true;
    const text = normalize([item.title, item.topic, item.mnemonic || '', item.rule, item.pitfall, item.question, item.answer].join(' '));
    return words.every(word => text.includes(word));
  });
  syncMustBtn();
  renderMustBar();
  status.textContent = `${subjectInfo[subject].name}${mustOnly ? ' · ⭐ 考前必背' : ''} · ${matches.length} 条考点`;
  currentMatches = matches;
  if (!matches.length) {
    results.innerHTML = '<div class="card points-empty"><p>没找到符合筛选条件的考点。</p><button class="btn" id="resetPoints" type="button">重置筛选</button></div>';
    document.getElementById('resetPoints').addEventListener('click', () => {
      keyword.value = '';
      stageFilter.value = '';
      mustOnly = false;
      updateTopics('');
      typeFilter.value = '';
      updateURL();
      render();
      keyword.focus();
    });
    return;
  }
  results.innerHTML = Object.entries(stages).map(([stage, label]) => {
    const group = matches.filter(item => item.stage === stage);
    if (!group.length) return '';
    return `<section class="point-group" aria-labelledby="points-${stage}">
      <h2 id="points-${stage}">${label}</h2>
      <div class="point-grid">${group.map(item => pointHTML(item, bank.sources)).join('')}</div>
    </section>`;
  }).join('');
}
function updateSubjectButtons() {
  tabList.querySelectorAll('button').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.subject === subject));
  });
}

tabList.innerHTML = Object.entries(subjectInfo).map(([key, info]) => `
  <button class="point-subject tone-${key}" type="button" data-subject="${key}" aria-pressed="false">
    <svg class="icon" aria-hidden="true"><use href="./assets/icons/ui.svg#${info.icon}"></use></svg>${info.name}
  </button>`).join('');
tabList.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || subject === button.dataset.subject) return;
  subject = button.dataset.subject;
  mustOnly = false;
  updateStages(stageFilter.value);
  updateTopics('');
  updateSubjectButtons();
  updateURL();
  render();
});
mustBar?.addEventListener('click', event => {
  const pill = event.target.closest('[data-must-sub]');
  if (!pill) return;
  const targetSub = pill.dataset.mustSub;
  const targetStage = pill.dataset.mustStage;
  const alreadyOn = mustOnly && subject === targetSub && stageFilter.value === targetStage;
  subject = targetSub;
  updateStages(targetStage);
  updateTopics('');
  typeFilter.value = '';
  keyword.value = '';
  mustOnly = !alreadyOn;
  updateSubjectButtons();
  updateURL();
  render();
});
mustBtn?.addEventListener('click', () => {
  mustOnly = !mustOnly;
  updateURL();
  render();
});
stageFilter.addEventListener('change', () => {
  updateTopics(topicFilter?.value || '');
  updateURL();
  render();
});
for (const filter of [topicFilter, typeFilter].filter(Boolean)) {
  filter.addEventListener('change', () => { updateURL(); render(); });
}
keyword.addEventListener('input', event => { if (!event.isComposing) render(); });
keyword.addEventListener('compositionend', render);

let currentMatches = [];
function currentFilteredMatches() { return currentMatches; }

trackPoints('visit');
updateStages(params.get('book'));
updateTopics(params.get('topic'));
typeFilter.value = Object.hasOwn(types, params.get('type')) ? params.get('type') : '';
updateSubjectButtons();
filters.hidden = false;
renderFinalReviewSheet();

const reciteBtn = document.getElementById('pointReciteBtn');
const revealAllBtn = document.getElementById('pointRevealAllBtn');
const hideAllBtn = document.getElementById('pointHideAllBtn');
reciteBtn?.addEventListener('click', () => {
  reciteMode = !reciteMode;
  reciteBtn.setAttribute('aria-pressed', String(reciteMode));
  reciteBtn.classList.toggle('primary', reciteMode);
  reciteBtn.textContent = reciteMode ? '👁️ 已开背诵遮罩（点绿块显答案）' : '👁️ 开启背诵遮罩';
  if (revealAllBtn) revealAllBtn.hidden = !reciteMode;
  if (hideAllBtn) hideAllBtn.hidden = !reciteMode;
  render();
});
revealAllBtn?.addEventListener('click', () => {
  results.querySelectorAll('.pt-blank').forEach(el => el.classList.add('revealed'));
});
hideAllBtn?.addEventListener('click', () => {
  results.querySelectorAll('.pt-blank').forEach(el => el.classList.remove('revealed'));
});
results.addEventListener('click', event => {
  const blank = event.target.closest('.pt-blank');
  if (blank) blank.classList.toggle('revealed');
});
document.getElementById('pointPrintNoteBtn')?.addEventListener('click', () => openPointsPrint(currentFilteredMatches(), false));
document.getElementById('pointPrintBlankBtn')?.addEventListener('click', () => openPointsPrint(currentFilteredMatches(), true));
render();

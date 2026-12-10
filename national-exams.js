/* National exam catalogue. Question practice uses the app's existing renderer. */
(() => {
  'use strict';
  const labels = { chinese: '语文', math: '数学', english: '英语', physics: '物理',
    chemistry: '化学', lishi: '历史', daode: '道法', dili: '地理', shengwu: '生物' };
  const subjects = Object.keys(labels);
  const escape = value => String(value ?? '').replace(/[&<>"']/g,
    char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const state = { subject: 'all', region: '', year: '', mode: 'paper', paper: null, showAnswers: false };
  const pending = new Map();
  const papers = new Map();
  const catalogUrl = './data/national-catalog.js?v=20261210d';
  const dataVersion = (catalogUrl.match(/national-catalog-([a-f0-9]+)\.js(?:\?|$)/) || [null, '20261210d'])[1];
  let catalog;
  let retiredPapers = [];
  // “全国中考真题”页只放真题：早鸟卷、同步章节卷、精编模拟卷在首页有自己的入口（本周一卷等仍会用到它们的题）
  const isExamPaper = paper => !paper.earlybird && !paper.sync && !paper.claude && !paper.finalSprint;
  let app;
  let revision = 0;
  let opened = false;

  // 目录响应超时或缓存内容异常时，换请求地址再试。
  function loadScriptOnce(url, ready, timeoutMs) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = url;
      const finish = ok => {
        clearTimeout(timer);
        script.onload = script.onerror = null;
        if (ok) resolve();
        else { script.remove(); reject(new Error('资料加载失败，请检查网络后重试。')); }
      };
      const timer = setTimeout(() => finish(false), timeoutMs);
      script.onload = () => finish(!ready || ready());
      script.onerror = () => finish(false);
      document.head.appendChild(script);
    });
  }
  function loadScript(url, ready, timeoutMs = 15000) {
    if (pending.has(url)) return pending.get(url);
    const promise = (async () => {
      for (let attempt = 0; ; attempt++) {
        const source = attempt ? url + (url.includes("?") ? "&" : "?") + "retry=" + Date.now() : url;
        try { return await loadScriptOnce(source, ready, timeoutMs); } catch (error) {
          if (attempt >= 2) { pending.delete(url); throw error; }
          await new Promise(r => setTimeout(r, attempt ? 3000 : 1000));
        }
      }
    })();
    pending.set(url, promise);
    return promise;
  }

  async function getCatalog() {
    if (!catalog) {
      await loadScript(catalogUrl, () => Array.isArray(window.NATIONAL_CATALOG?.papers), 6000);
      catalog = window.NATIONAL_CATALOG.papers;
      retiredPapers = window.NATIONAL_CATALOG.retiredPapers || [];
    }
    return catalog;
  }

  async function getQuestions(paper) {
    if (paper.finalSprint) {
      const response = await fetch("/api/access/final-paper/" + encodeURIComponent(paper.id), { cache: "no-store" });
      if (!response.ok) throw new Error("这份冲刺卷暂时无法加载。");
      const { questions } = await response.json();
      if (!Array.isArray(questions) || (questions.length !== 1 && questions.length !== paper.questionCount)) throw new Error("这份冲刺卷暂时无法加载。");
      return questions.map((question, i) => ({ ...question, preview: i === 0 }));
    }
    if (!papers.has(paper.id)) {
      await loadScript(paper.data + '?v=' + dataVersion, () => Array.isArray(window.NATIONAL_PAPERS?.[paper.id]));
      const questions = window.NATIONAL_PAPERS?.[paper.id];
      if (!Array.isArray(questions) || questions.length !== paper.questionCount) throw new Error('这份真题暂时无法加载。');
      // 免费试做：英语每种题型只开放目录中首套含该题型卷子的第一组；作文不开放。其他科第一组或前 5 题。
      const previewIds = new Set();
      if (paper.claude || paper.sync) {
        // 精编模拟卷：免费看前 5 题（手机做、打印体验卷都只含这 5 题）。
        [...questions].sort((a, b) => a.number - b.number).slice(0, 5).forEach(q => previewIds.add(q.id));
      } else if (paper.subject === 'english') {
        const seen = new Map();
        const firstQ = questions[0];
        const firstGroupId = firstQ?.groupId;
        for (const q of questions) {
          const key = q.section || 'other';
          const count = seen.get(key) || 0;
          const first = questions.find(x => (x.section || 'other') === key);
          const trialPaper = catalog.find(p => isExamPaper(p) && p.subject === 'english' && p.data && p.sections?.[key]);
          const isTrialPaperGroup = key !== '书面表达' && paper.id === trialPaper?.id &&
            (q.groupId ? q.groupId === first.groupId : count < (key === '情景交际' ? 2 : 5));
          const isThisPaperFirstGroup = key !== '书面表达' &&
            (firstGroupId ? q.groupId === firstGroupId : q.number <= (firstQ?.number ? firstQ.number + 4 : 5));
          if (isTrialPaperGroup || isThisPaperFirstGroup) previewIds.add(q.id);
          seen.set(key, count + 1);
        }
      } else {
        (questions[0]?.materialHtml ? questions.filter(q => q.groupId === questions[0].groupId) : questions.slice(0, 5)).forEach(q => previewIds.add(q.id));
      }
      questions.forEach(question => { question.preview = previewIds.has(question.id); });
      papers.set(paper.id, questions);
    }
    return papers.get(paper.id);
  }

  function goBack() {
    leave();
    app.home();
  }

  function leave() {
    opened = false;
    revision++;
    if (location.hash === '#national') history.replaceState(null, '', location.pathname + location.search);
  }

  function shell(content) {
    document.body.classList.remove('practice');
    app.view.innerHTML = `
      <div class="national-header">
        <button type="button" class="btn text-button" data-national="home">← 返回首页</button>
        <h1 id="nationalTitle" tabindex="-1">全国中考真题卷 · 查看与 A4 打印</h1>
        <p class="muted">对标纸质真题汇编：全 9 科原卷免费查看，试题和参考答案可分开打印。每个家庭可选 1 套免费试印。</p>
      </div>${content}`;
    app.view.querySelector('[data-national="home"]').addEventListener('click', goBack);
  }

  function drawFilters(available) {
    const forSubject = state.subject === 'all' ? available : available.filter(paper => paper.subject === state.subject);
    const regions = [...new Set(forSubject.map(paper => paper.region))].sort((a, b) => a === '福建' ? -1 : b === '福建' ? 1 : a.localeCompare(b, 'zh'));
    const years = [...new Set(forSubject.map(paper => paper.year))].sort((a, b) => b - a);
    if (state.region && !regions.includes(state.region)) state.region = '';
    if (state.year && !years.some(y => String(y) === state.year)) state.year = '';
    const liveSubjects = subjects.filter(subject => available.some(paper => paper.subject === subject));
    const countOf = subj => available.filter(p => p.subject === subj).length;
    return `<section class="card national-filters" aria-label="筛选真题">
      <div class="national-tabs" role="group" aria-label="练习方式">
        <button class="btn ${state.mode === 'paper' ? 'primary' : ''}" data-mode="paper" type="button" aria-pressed="${state.mode === 'paper'}">🖨️ 按原卷看 / 打印</button>
        <button class="btn ${state.mode === 'short' ? 'primary' : ''}" data-mode="short" type="button" aria-pressed="${state.mode === 'short'}">${state.subject === 'english' ? '按题型刷题' : '在线短练'}</button>
      </div>
      <div class="national-subjects" role="group" aria-label="选择科目">
        <button type="button" class="btn ${state.subject === 'all' ? 'primary' : ''}" data-subject="all" aria-pressed="${state.subject === 'all'}">全部 ${available.length}</button>
        ${liveSubjects.map(subject => `<button type="button" class="btn ${state.subject === subject ? 'primary' : ''}" data-subject="${subject}" aria-pressed="${state.subject === subject}">${labels[subject]} <small>${countOf(subject)}</small></button>`).join('')}
      </div>
      <div class="national-selects">
        <label>地区<select id="nationalRegion"><option value="">全部地区</option>${regions.map(region => `<option ${state.region === region ? 'selected' : ''}>${escape(region)}</option>`).join('')}</select></label>
        <label>年份<select id="nationalYear"><option value="">全部年份</option>${years.map(year => `<option ${String(year) === state.year ? 'selected' : ''}>${year}</option>`).join('')}</select></label>
      </div>
    </section>`;
  }

  function paperCard(paper) {
    const questionCount = paper.questionCount || 0;
    const images = paper.pages?.length || 0;
    const ansImages = paper.answerPages?.length || 0;
    const description = questionCount
      ? `${paper.description || '已录入真题'} · ${questionCount} 道可在线刷`
      : ansImages ? `高清原卷 ${images} 页 · 独立答案 ${ansImages} 页` : paper.description || (images ? `高清原卷 ${images} 页` : '已整理真题');
    const readBtnLabel = images ? (ansImages ? '🖨️ 看原卷 / 打印（含答案）' : '🖨️ 看原卷 / 打印') : '查看试题 / 答案';
    const startBtnLabel = state.mode === 'short'
      ? (paper.subject === 'english' ? '阅读 1 篇' : '练 5 题')
      : (app?.hasAccess?.() || app?.paperOpen?.(paper))
        ? '手机按原题练'
        : app?.freePhonePaper?.()
          ? '试做体验（免费整卷已领）'
          : '手机做整卷（免费 1 套）';
    return `<article class="card national-paper-card">
      <div class="national-paper-meta"><span>${escape(paper.region)}</span><span>${paper.year}</span><span class="is-subj">${escape(labels[paper.subject] || paper.subjectLabel || '')}</span>${images ? '<span class="is-print">A4 原卷</span>' : ''}${paper.audio ? '<span class="is-audio">🎧 含真题听力</span>' : ''}</div>
      <h2>${escape(paper.title)}</h2><p class="muted">${escape(description)}</p>
      <div class="national-actions">
        <button class="btn ${questionCount && state.mode === 'short' ? '' : 'primary'}" type="button" data-read="${paper.id}">${readBtnLabel}</button>
        ${questionCount ? `<button class="btn ${state.mode === 'short' ? 'primary' : ''}" type="button" data-start="${paper.id}">${startBtnLabel}</button>` : ''}
      </div>
    </article>`;
  }

  function sprintPaperListHTML() {
    if (state.mode !== 'paper' || state.region || state.year) return '';
    const grades = { '7-up': '七上', '8-up': '八上', '9-up': '九上' };
    const papers = catalog.filter(paper => paper.finalSprint &&
      (state.subject === 'all' || paper.subject === state.subject))
      .sort((a, b) => a.stage.localeCompare(b.stage) || (a.sprintTier || 'L1').localeCompare(b.sprintTier || 'L1'));
    if (!papers.length) return '';
    return `<section class="national-sprint-section" aria-labelledby="nationalSprintTitle">
      <h2 id="nationalSprintTitle">期末冲刺卷</h2>
      <div class="national-sprint-grid" data-grade-short>
        ${papers.map(paper => `<button class="card national-sprint-paper" type="button" data-sprint-list-print="${escape(paper.id)}">
          <span class="sprint-feature-badge">★ 期末热点母题</span>
          <b>${escape(grades[paper.stage] || paper.stage)} · ${escape(labels[paper.subject] || paper.subjectLabel)}${paper.sprintTier && paper.sprintTier !== 'L1' ? ` · ${escape(paper.sprintTier)}` : ''}</b>
          ${paper.hasVideo ? '<span class="sprint-video-badge">内含讲解视频</span>' : ''}
          <span class="national-sprint-action">${paper.questionCount} 题 · A4 打印 ›</span>
        </button>`).join('')}
      </div>
    </section>`;
  }

  // 英语按中考题型练：单选一次 10 道；完形、阅读、七选五、短文填空一次一篇；情景交际 5 组；作文 1 篇。
  const ENGLISH_TYPES = [
    ['单项选择', '语法、词汇、交际', 10], ['语法选择', '按篇逐空练习语法', 0], ['完形填空', '按篇逐空练习', 0],
    ['阅读理解', '一篇文章，整组练习', 0], ['七选五', '选句还原短文', 0], ['补全对话', '从选项里选句子补全对话', 0],
    ['配对阅读', '为每条描述选出对应项', 0], ['短文填空', '用词的正确形式填空', 0], ['情景交际', '自己写句子补全对话', 5],
    ['句子运用', '句型转换、翻译和连词成句', 5], ['回答问题', '读短文，用完整句子回答', 0], ['书面表达', '写一篇作文，对照得分点', 1],
  ];
  const englishPapers = (all = false) => catalog.filter(paper => isExamPaper(paper) && paper.subject === 'english' && paper.data &&
    (all || ((!state.region || paper.region === state.region) && (!state.year || String(paper.year) === state.year))));
  function englishTypeCards() {
    const papersHere = englishPapers();
    const count = type => papersHere.reduce((sum, paper) => sum + (paper.sections?.[type] || 0), 0);
    const cards = ENGLISH_TYPES.filter(([type]) => count(type)).map(([type, hint]) => `<article class="card national-paper-card national-type-card">
      <h2>${escape(type)}</h2><p class="muted">${escape(hint)} · 共 ${count(type)} 题，来自 ${papersHere.filter(p => p.sections?.[type]).length} 套真题</p>
      <div class="national-actions"><button class="btn primary" type="button" data-type="${escape(type)}">${app.hasAccess() ? '练一组' : type === '书面表达' ? '完整版可练' : '免费试一组'}</button></div></article>`).join('');
    const note = app.hasAccess() ? '按中考题型练，每题都有中文解析。想直接看原卷或打印，切到「🖨️ 按原卷看 / 打印」。'
      : '原卷免费看，可选 1 套免费打印（切到「🖨️ 按原卷看 / 打印」）。在线刷题和中文解析属于完整版权益；每种题型先免费试一组。';
    return cards ? `<p class="national-status muted">${note}</p><div class="national-paper-grid">${cards}</div>` : '';
  }
  async function startType(button) {
    const origText = button.textContent;
    button.disabled = true;
    button.textContent = '正在加载…';
    const version = ++revision;
    try {
      const type = button.dataset.type;
      // 优先使用当前地区/年份筛选下的真题；未解锁时若该筛选下该题型无试做组，再回退到全库试做组
      let lists = await Promise.all(englishPapers(false).filter(paper => paper.sections?.[type]).map(getQuestions));
      if (version !== revision || !opened) return;
      let all = lists.flat().filter(q => q.section === type);
      let pool = app.hasAccess() ? all : all.filter(q => q.preview);
      if (!app.hasAccess() && !pool.length && (state.region || state.year)) {
        lists = await Promise.all(englishPapers(true).filter(paper => paper.sections?.[type]).map(getQuestions));
        if (version !== revision || !opened) return;
        all = lists.flat().filter(q => q.section === type);
        pool = all.filter(q => q.preview);
      }
      if (!pool.length) { app.unlock?.(`「${type}」在线刷题属于完整版权益，原卷可以免费查看，家庭可选 1 套免费打印。`); return; }
      const progress = app.progress();
      const fresh = pool.filter(q => !progress.banks[q.id]?.done);
      const source = fresh.length ? fresh : pool;
      const size = (ENGLISH_TYPES.find(([name]) => name === type) || [])[2];
      let chosen;
      if (!size) {
        const groupId = source[Math.floor(Math.random() * source.length)].groupId;
        chosen = pool.filter(q => q.groupId === groupId);
        if (!app.hasAccess() && source === pool && pool.every(q => app.progress().banks[q.id]?.done)) {
          app.unlock?.(`免费的「${type}」已经做完了。开通完整版可刷全部真题与中文解析。`);
          return;
        }
      } else {
        chosen = [...source].sort(() => Math.random() - 0.5).slice(0, size);
      }
      app.practice(chosen);
      window.scrollTo(0, 0);
    } catch (error) { app.toast(error.message); }
    finally { button.disabled = false; button.textContent = origText; }
  }

  function render() {
    state.paper = null;
    const allExams = catalog.filter(isExamPaper);
    const forSubject = state.subject === 'all' ? allExams : allExams.filter(paper => paper.subject === state.subject);
    if (state.region && !forSubject.some(paper => paper.region === state.region)) state.region = '';
    if (state.year && !forSubject.some(paper => String(paper.year) === state.year)) state.year = '';
    const filtered = forSubject.filter(paper =>
      (!state.region || paper.region === state.region) && (!state.year || String(paper.year) === state.year))
      .sort((a, b) => (b.year - a.year) || (a.region === '福建' ? -1 : b.region === '福建' ? 1 : 0));
    // 只有高清扫描原卷（暂无在线题）的科目（如地理、生物、历史、道法），自动展示可打印原卷，不再弹出空状态拦截
    const hasOnline = filtered.some(paper => paper.questionCount > 0);
    if (state.mode === 'short' && filtered.length && !hasOnline) state.mode = 'paper';
    const practice = state.mode === 'short' ? filtered.filter(paper => paper.questionCount > 0) : filtered;
    const typeCards = state.subject === 'english' && state.mode === 'short' ? englishTypeCards() : '';
    if (typeCards) {
      shell(`${drawFilters(allExams)}${typeCards}`);
      wireFilters();
      app.view.querySelectorAll('[data-type]').forEach(button => button.addEventListener('click', () => { void startType(button); }));
      return;
    }
    shell(`${drawFilters(allExams)}
      ${sprintPaperListHTML()}
      <p class="national-status muted" role="status">${app.hasAccess() ? '已解锁完整版：全 9 科高清原卷随时免费看与 A4 打印，在线真题也能随便刷。' : app?.freePhonePaper?.() ? `全 9 科原卷免费看，每个家庭可选 1 套免费打印。您已领取的手机练习整卷为《${escape(app.freePhonePaper().title || '')}》，其他真题每种题型可先免费试做一组。` : '全 9 科原卷免费看，每个家庭可选 1 套免费 A4 打印。手机在线刷整卷每人可免费试 1 套，完整版解锁全部在线刷题与解析。'}</p>
      <div class="national-paper-grid">${practice.length ? practice.map(paperCard).join('') :
        `<section class="card national-empty"><h2>${filtered.length ? '这科目前提供高清原卷与参考答案' : '当前筛选下暂无试卷'}</h2><p class="muted">${filtered.length ? '切换「🖨️ 按原卷看 / 打印」即可查看原卷和选择打印。' : '可以切换科目、地区或年份再看看。'}</p>${filtered.length ? '<button type="button" class="btn primary" id="switchToPapers">查看并打印原卷</button>' : ''}</section>`}</div>`);
    wireFilters();
    document.getElementById('switchToPapers')?.addEventListener('click', () => { state.mode = 'paper'; render(); });
    app.view.querySelectorAll('[data-sprint-list-print]').forEach(button => button.addEventListener('click', () => {
      void app.printSprintPaper?.(button.dataset.sprintListPrint);
    }));
    app.view.querySelectorAll('[data-start]').forEach(button => button.addEventListener('click', () => { void start(button); }));
    app.view.querySelectorAll('[data-read]').forEach(button => button.addEventListener('click', () => { void readPaper(button.dataset.read); }));
  }

  function wireFilters() {
    app.view.querySelectorAll('[data-mode]').forEach(button => button.addEventListener('click', () => { state.mode = button.dataset.mode; render(); }));
    app.view.querySelectorAll('[data-subject]').forEach(button => button.addEventListener('click', () => { state.subject = button.dataset.subject; render(); }));
    for (const [id, key] of [['nationalRegion', 'region'], ['nationalYear', 'year']]) {
      document.getElementById(id).addEventListener('change', event => { state[key] = event.target.value; render(); });
    }
  }

  async function start(button) {
    const origText = button.textContent;
    button.disabled = true;
    button.textContent = '正在加载…';
    const version = ++revision;
    try {
      const paper = catalog.find(item => item.id === button.dataset.start);
      const questions = await getQuestions(paper);
      if (version !== revision || !opened) return;
      let whole = app.hasAccess() || app.paperOpen?.(paper);
      if (!whole && state.mode === 'paper' && app.claimPaper) {
        const claim = await app.claimPaper(paper);
        if (claim === 'cancel') return;
        whole = claim === 'full';
      }
      const pool = whole ? questions : questions.filter(q => q.preview);
      if (!pool.length) {
        const used = app.freePhonePaper?.();
        const msg = used
          ? `免费手机做整卷机会已用在《${used.title || '另一套试卷'}》上。开通完整版可在线刷全部科目真题与解析；高清原卷可免费查看，家庭可选 1 套免费打印。`
          : '在线刷题属于完整版权益，原卷随时免费看，家庭可选 1 套免费打印。';
        app.unlock?.(msg);
        return;
      }
      const progress = app.progress();
      const fresh = pool.filter(question => !progress.banks[question.id]?.done);
      const choices = fresh.length ? fresh : pool;
      let chosen = pool;
      if (state.mode === 'short') {
        if (paper.subject === 'english') chosen = pool.filter(question => question.groupId === choices[0].groupId);
        else chosen = choices.slice(0, 5);
      }
      app.practice(chosen);
      window.scrollTo(0, 0);
    } catch (error) { app.toast(error.message); }
    finally { button.disabled = false; button.textContent = origText; }
  }

  function formatQuestionBody(question) {
    if (question.originalHtml && typeof question.originalHtml === 'string' && question.originalHtml !== 'undefined') {
      return question.originalHtml;
    }
    const parts = [];
    if (question.stem || question.number) {
      parts.push(`<p><strong>第 ${question.number || ''} 题${question.section ? ` · ${escape(question.section)}` : ''}</strong> ${escape(question.stem || '')}</p>`);
    }
    if (question.options?.length) {
      parts.push(`<div class="national-options" style="margin: 8px 0 12px 16px;">${question.options.map(opt =>
        `<div style="margin: 4px 0;"><b>${escape(opt?.key || '')}.</b> ${escape(opt?.text || '')}</div>`).join('')}</div>`);
    }
    const imageUrl = question.imageUrl || question.image;
    if (imageUrl) {
      parts.push(`<figure><img class="sprint-fig" src="${escape(imageUrl)}" alt="第 ${question.number || ''} 题配图" loading="lazy"></figure>`);
    }
    return parts.join('');
  }

  function formatQuestionAnswer(question) {
    const ansParts = [];
    let ansText = '';
    if (question.answer && question.answer.length) {
      ansText = question.type === 'judge'
        ? (question.answer[0] === 'true' ? '正确（True）' : '错误（False）')
        : question.answer.join('、');
    } else if (question.sample) {
      ansText = question.sample;
    }
    if (ansText && ansText !== 'undefined') {
      ansParts.push(`<strong>答案 ${escape(ansText)}</strong>`);
    }
    if (question.points?.length) {
      ansParts.push(`<div style="margin: 6px 0; font-size: 0.95em;"><strong>评分标准：</strong><ul style="margin: 4px 0 4px 20px; padding: 0;">${question.points.map(p => `<li>${escape(p?.text || '')}${p?.score != null ? ` (${p.score}分)` : ''}</li>`).join('')}</ul></div>`);
    }
    if (question.explanation && question.explanation !== 'undefined') {
      ansParts.push(`<p style="margin: 6px 0;">${escape(question.explanation).replace(/\n/g, '<br>')}</p>`);
    }
    if (!ansParts.length) return '';
    return `<div class="national-answer">${ansParts.join('')}</div>`;
  }

  function readerContent(paper, questions) {
    if (paper.pages?.length) {
      const pageImages = (paths, title, idAttr = '') => `<section class="national-original"${idAttr ? ` id="${idAttr}"` : ''}><h2>${title}</h2>${(paths || []).map((url, i) =>
        `<figure><img src="${escape(url)}" alt="${escape(paper.title)}${title}第 ${i + 1} 页" loading="${i < 2 ? 'eager' : 'lazy'}" decoding="async"><figcaption>${title} · 第 ${i + 1} 页</figcaption></figure>`).join('')}</section>`;
      const ansSection = paper.answerPages?.length
        ? `<div id="nationalAnswerWrap" ${state.showAnswers ? '' : 'hidden'}>${state.showAnswers ? pageImages(paper.answerPages, '参考答案', 'nationalAnswerSection') : ''}</div>`
        : '';
      return pageImages(paper.pages, '原卷试题') + ansSection;
    }
    const desc = paper.description || '已核对试题';
    return `<section class="national-prepared"><p class="muted">以下为${escape(desc)}，共 ${questions.length} 道。</p>${questions.map((question, i) =>
      `<article class="national-source-question">${question.materialHtml && (i === 0 || questions[i - 1].groupId !== question.groupId) ? `<div class="national-reading">${question.materialHtml}</div>` : ''}${formatQuestionBody(question)}
      ${state.showAnswers ? formatQuestionAnswer(question) : ''}</article>`).join('')}</section>`;
  }

  async function readPaper(id) {
    const version = ++revision;
    const paper = catalog.find(item => item.id === id);
    state.paper = paper;
    state.showAnswers = false;
    try {
      const questions = paper.data ? await getQuestions(paper) : [];
      if (version !== revision || !opened) return;
      const pageImages = (paths, title, idAttr = '') => `<section class="national-original"${idAttr ? ` id="${idAttr}"` : ''}><h2>${title}</h2>${(paths || []).map((url, i) =>
        `<figure><img src="${escape(url)}" alt="${escape(paper.title)}${title}第 ${i + 1} 页" loading="${i < 2 ? 'eager' : 'lazy'}" decoding="async"><figcaption>${title} · 第 ${i + 1} 页</figcaption></figure>`).join('')}</section>`;
      const wireImgErrors = root => {
        root.querySelectorAll('.national-original img').forEach(img => {
          img.addEventListener('error', () => {
            const cap = img.parentElement?.querySelector('figcaption');
            if (cap && !cap.dataset.failed) {
              cap.dataset.failed = '1';
              cap.textContent += '（图片加载较慢，请刷新或切换网络重试）';
            }
          });
        });
      };
      const resolveAudio = url => {
        if (!url) return '';
        const h = location.hostname;
        if ((h === 'x4m.cc.cd' || h === 'eo.x4m.cc.cd') && url.startsWith('./')) return 'https://v.x4m.cc.cd/' + url.slice(2);
        return url;
      };
      const audioBar = paper.audio ? `<div class="national-audio-bar"><div class="national-audio-head"><b>🎧 本卷真题听力音频（支持边听边做）</b><div class="national-audio-speeds"><button type="button" class="btn sm" data-audio-rate="0.85">0.85×</button><button type="button" class="btn sm primary" data-audio-rate="1">1.0×</button><button type="button" class="btn sm" data-audio-rate="1.2">1.2×</button></div></div><audio id="nationalAudio" controls preload="none" src="${escape(resolveAudio(paper.audio))}"></audio></div>` : '';
      const draw = () => {
        shell(`<div class="national-reader-bar"><button type="button" class="btn" id="nationalBack">← 返回列表</button>${paper.pages?.length && !paper.answerPages?.length ? '' : `<button type="button" class="btn" id="nationalAnswers">${state.showAnswers ? '收起答案' : '显示答案'}</button>`}<button type="button" class="btn" id="nationalPrint">${app.printPaperLabel(paper)}</button></div>
          ${window.X4MPrintHelp?.html() || ''}
          <h2 class="national-reader-title">${escape(paper.title)}</h2>${audioBar}<div class="national-reader" id="nationalPrintArea">${readerContent(paper, questions)}</div>`);
        document.getElementById('nationalBack').onclick = () => { revision++; render(); };
        const audioEl = document.getElementById('nationalAudio');
        if (audioEl) {
          app.view.querySelectorAll('[data-audio-rate]').forEach(btn => btn.addEventListener('click', () => {
            audioEl.playbackRate = Number(btn.dataset.audioRate) || 1;
            app.view.querySelectorAll('[data-audio-rate]').forEach(b => b.classList.toggle('primary', b === btn));
          }));
        }
        wireImgErrors(app.view);
        const answersButton = document.getElementById('nationalAnswers');
        if (answersButton) answersButton.onclick = () => {
          state.showAnswers = !state.showAnswers;
          if (paper.pages?.length && paper.answerPages?.length) {
            const wrap = document.getElementById('nationalAnswerWrap');
            if (wrap) {
              wrap.hidden = !state.showAnswers;
              if (state.showAnswers && !wrap.childElementCount) {
                wrap.innerHTML = pageImages(paper.answerPages, '参考答案', 'nationalAnswerSection');
                wireImgErrors(wrap);
              }
              answersButton.textContent = state.showAnswers ? '收起答案' : '显示答案';
              if (state.showAnswers) wrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
              return;
            }
          }
          draw();
        };
        document.getElementById('nationalPrint').onclick = async event => {
          const button = event.currentTarget;
          button.disabled = true;
          button.textContent = '正在准备…';
          try {
            const claim = await app.claimPrintPaper(paper);
            if (state.paper?.id !== id || !opened || claim === 'cancel') return;
            if (claim !== 'full') {
              const used = app.freePrintPaper()?.title || '另一套试卷';
              app.unlock(`免费打印额度已用在《${used}》上。开通后可打印《${paper.title}》，试题和答案可分开印。`);
              return;
            }
            const images = [...document.querySelectorAll('#nationalPrintArea img')].filter(img => !img.closest('[hidden]'));
            images.forEach(img => { img.loading = 'eager'; });
            await Promise.all(images.map(img => img.decode().catch(() => {})));
            if (state.paper?.id !== id || !opened) return;
            document.body.classList.add('national-printing');
            // 微信等 App 里打印没反应：共享脚本会提示换浏览器打开
            if (window.QuizReferrals?.print) window.QuizReferrals.print(location.origin + '/#national');
            else window.print();
          } catch { app.toast('原卷图片尚未加载完成，请稍后重试。'); }
          finally { button.disabled = false; button.textContent = app.printPaperLabel(paper); }
        };
      };
      draw();
      window.scrollTo(0, 0);
    } catch (error) { app.toast(error.message); render(); }
  }

  async function open(options = {}) {
    if (!app) return;
    if (options.subject) { state.subject = options.subject; state.region = ''; state.year = ''; }
    if (options.mode) state.mode = options.mode;
    opened = true;
    const version = ++revision;
    if (location.hash !== '#national') history.pushState(null, '', '#national');
    shell('<div class="card" role="status">正在加载真题目录…</div>');
    try {
      await getCatalog();
      if (version === revision && opened) { render(); document.getElementById('nationalTitle')?.focus(); }
    } catch (error) {
      if (version !== revision || !opened) return;
      shell(`<div class="card"><p>${escape(error.message)}</p><button type="button" class="btn" id="nationalRetry">重试</button></div>`);
      document.getElementById('nationalRetry').onclick = open;
    }
  }

  window.addEventListener('afterprint', () => document.body.classList.remove('national-printing'));
  window.addEventListener('hashchange', () => {
    if (location.hash === '#national') void open();
    else if (opened) { opened = false; revision++; app?.home(); }
  });
  // ---- 给首页、打印、错题本、搜索用的接口 ----
  async function findPaper(id) {
    const list = await getCatalog();
    return list.find(item => item.id === id || item.legacyPaperId === id) || retiredPapers.find(item => item.id === id);
  }
  async function loadPaper(id) {
    const paper = await findPaper(id);
    if (!paper?.data) return [];
    return getQuestions(paper);
  }
  async function loadSubject(subject, filter = () => true) {
    const list = (await getCatalog()).filter(paper => !paper.earlybird && paper.subject === subject && paper.data && filter(paper));
    return (await Promise.all(list.map(getQuestions))).flat();
  }
  async function resolve(ids) {
    const wanted = [...new Set(ids)].filter(id => String(id).startsWith('national-'));
    if (!wanted.length) return [];
    const list = await getCatalog();
    const needed = [...list, ...retiredPapers].filter(paper => paper.data && wanted.some(id =>
      id.startsWith(`national-${paper.id}-q`) || (paper.legacyPaperId && id.startsWith(`national-${paper.legacyPaperId}-q`))));
    const loaded = (await Promise.all(needed.map(paper => getQuestions(paper).catch(() => [])))).flat();
    const set = new Set(wanted);
    return loaded.filter(q => set.has(q.id));
  }
  function refresh() {
    if (opened && catalog && !state.paper) render();
  }
  window.NationalExams = { attach: options => { app = options; }, open, leave, refresh, catalog: getCatalog, findPaper, loadPaper, loadSubject, resolve, labels };
})();

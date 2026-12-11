'use strict';

const MANIFEST_URL = './data/study-chapters.json?v=20261211';

const chapterSubtitle = document.querySelector('#chapterSubtitle');
const chapterHeading = document.querySelector('#chapterHeading');
const chapterDesc = document.querySelector('#chapterDesc');
const studyPrintTip = document.querySelector('#studyPrintTip');
const studyFiles = document.querySelector('#studyFiles');
const studyStages = document.querySelector('#studyStages');
const accessNote = document.querySelector('#studyAccess');
const unlockLink = document.querySelector('#studyOffer');
const player = document.querySelector('#studyPlayer');
const videoTitle = document.querySelector('#studyVideoTitle');
const videoRef = document.querySelector('#studyVideoRef');
const video = document.querySelector('#studyVideo');
const videoError = document.querySelector('#studyVideoError');

let confirmedAccess = null;
let activeChapter = null;
let selectedLessonBtn = null;

const accessPromise = fetch('/api/access/status', { cache: 'no-store' })
  .then(async response => (response.ok ? (await response.json()).authenticated === true : null))
  .catch(() => null);

function showAccessPrompt(paid) {
  if (!activeChapter) return;
  accessNote.textContent = paid === null
    ? '暂时无法确认开通状态，请刷新后重试。'
    : activeChapter.freeHint;
  unlockLink.hidden = paid === null;
  accessNote.scrollIntoView({ block: 'nearest' });
  if (paid === false) unlockLink.focus();
}

function updateLockVisuals(paid) {
  if (!activeChapter) return;
  unlockLink.hidden = paid === true;
  if (paid === true) {
    accessNote.textContent = activeChapter.paidHint;
  } else if (paid === false) {
    accessNote.textContent = activeChapter.freeHint;
  }

  for (const link of document.querySelectorAll('[data-paid-file]')) {
    link.classList.toggle('is-locked', paid !== true);
    const baseLabel = link.dataset.baseLabel || link.textContent;
    link.textContent = paid === true ? baseLabel : `${baseLabel} · 开通后可见`;
  }

  for (const btn of document.querySelectorAll('button[data-paid-lesson="true"]')) {
    btn.classList.toggle('is-locked', paid !== true);
    const badge = btn.querySelector('.badge');
    if (badge) {
      badge.textContent = paid === true ? '已开通' : '需开通';
      badge.className = paid === true ? 'badge free' : 'badge locked';
    }
  }
}

function renderFiles(chapter) {
  studyFiles.replaceChildren();
  for (const file of chapter.files) {
    const a = document.createElement('a');
    a.href = `${chapter.mediaBase}/${file.filename}`;
    a.target = '_blank';
    a.rel = 'noopener';
    a.dataset.baseLabel = file.label;

    const classes = ['action'];
    if (file.primary) classes.push('primary');
    if (file.audience === 'parent' && file.free) classes.push('parent-file');
    if (!file.free) {
      classes.push('is-locked');
      a.dataset.paidFile = 'true';
    }
    a.className = classes.join(' ');
    a.textContent = file.free ? file.label : `${file.label} · 开通后可见`;

    if (!file.free) {
      a.addEventListener('click', async event => {
        if (confirmedAccess === true) return;
        event.preventDefault();
        const paid = await accessPromise;
        if (paid === true) location.assign(a.href);
        else showAccessPrompt(paid);
      });
    }
    studyFiles.appendChild(a);
  }
}

function renderStages(chapter) {
  studyStages.replaceChildren();
  for (const stage of chapter.stages) {
    const section = document.createElement('section');
    section.className = 'panel';
    const headingId = `stage-${stage.id}`;
    section.setAttribute('aria-labelledby', headingId);

    const h2 = document.createElement('h2');
    h2.id = headingId;
    h2.textContent = stage.title;
    section.appendChild(h2);

    if (stage.note) {
      const note = document.createElement('p');
      note.className = 'stage-note';
      note.textContent = stage.note;
      section.appendChild(note);
    }

    const grid = document.createElement('div');
    grid.className = 'lessons';

    for (const lesson of stage.lessons) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.lesson = lesson.id;
      btn.setAttribute('aria-pressed', 'false');
      if (!lesson.free) {
        btn.dataset.paidLesson = 'true';
        btn.classList.add('is-locked');
      }

      const titleLine = document.createElement('span');
      titleLine.className = 'lesson-title';
      titleLine.textContent = `${lesson.id} ${lesson.title}`;

      const badge = document.createElement('span');
      badge.className = lesson.free ? 'badge free' : 'badge locked';
      badge.textContent = lesson.free ? '试听' : '需开通';
      titleLine.appendChild(badge);

      const metaLine = document.createElement('span');
      metaLine.className = 'lesson-meta';
      const secText = lesson.durationSec ? `约 ${lesson.durationSec} 秒` : '短课';
      metaLine.textContent = lesson.pdfRef ? `${secText} · 对应 ${lesson.pdfRef}` : secText;

      btn.append(titleLine, metaLine);

      btn.addEventListener('click', async () => {
        selectedLessonBtn = btn;
        if (!lesson.free) {
          const paid = await accessPromise;
          if (selectedLessonBtn !== btn) return;
          if (paid !== true) {
            showAccessPrompt(paid);
            return;
          }
        }

        for (const other of studyStages.querySelectorAll('button[data-lesson]')) {
          other.setAttribute('aria-pressed', String(other === btn));
        }

        player.hidden = false;
        videoError.hidden = true;
        videoTitle.textContent = `${lesson.id} ${lesson.title}`;
        videoRef.textContent = lesson.pdfRef ? `配套纸面讲练：${lesson.pdfRef}` : '';
        video.src = `${chapter.mediaBase}/${lesson.id}.mp4`;
        player.scrollIntoView({ block: 'nearest' });
        video.focus();
      });

      grid.appendChild(btn);
    }

    section.appendChild(grid);
    studyStages.appendChild(section);
  }
}

async function init() {
  video.addEventListener('error', () => {
    videoError.hidden = false;
  });

  try {
    const res = await fetch(MANIFEST_URL, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const manifest = await res.json();
    const params = new URLSearchParams(location.search);
    const wantedId = params.get('chapter') || manifest.defaultChapterId;
    const chapter = manifest.chapters.find(c => c.id === wantedId) || manifest.chapters[0];
    if (!chapter) throw new Error('No chapter configured');

    activeChapter = chapter;
    document.title = `${chapter.title} · 从零自学 · 爱丽克丝期末冲刺`;
    chapterSubtitle.textContent = chapter.subtitle;
    chapterHeading.textContent = `${chapter.gradeSubject} · ${chapter.title}`;
    chapterDesc.textContent = chapter.description;
    if (chapter.printTip) studyPrintTip.textContent = chapter.printTip;

    const backUrl = encodeURIComponent(`${location.pathname}${location.search}`);
    unlockLink.href = `./?buy=plans&from=sprint-study&back=${backUrl}&preview=${encodeURIComponent(chapter.previewParam || chapter.title)}`;

    renderFiles(chapter);
    renderStages(chapter);

    const paid = await accessPromise;
    confirmedAccess = paid;
    updateLockVisuals(paid);
  } catch (err) {
    accessNote.textContent = '课程清单加载失败，请刷新页面重试。';
    console.error('[sprint-study] init failed:', err);
  }
}

init();

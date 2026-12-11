'use strict';

const accessNote = document.querySelector('#studyAccess');
const unlockLink = document.querySelector('#studyOffer');
const lessons = [...document.querySelectorAll('[data-lesson]')];
const player = document.querySelector('#studyPlayer');
const videoTitle = document.querySelector('#studyVideoTitle');
const video = document.querySelector('#studyVideo');
const videoError = document.querySelector('#studyVideoError');
let confirmedAccess = null;

const access = fetch('/api/access/status', { cache: 'no-store' })
  .then(async response => response.ok ? (await response.json()).authenticated === true : null)
  .catch(() => null);

access.then(paid => {
  confirmedAccess = paid;
  unlockLink.hidden = paid === true;
  if (paid === true) accessNote.textContent = '已开通。可以观看全部 10 节课并打印整章资料。';
});

function showAccess(paid) {
  accessNote.textContent = paid === null ? '暂时无法确认开通状态，请刷新后重试。' : '第 01–02 课及第一课讲练可免费试学，开通后可继续学习。';
  unlockLink.hidden = paid === null;
  accessNote.scrollIntoView({ block: 'nearest' });
  if (paid === false) unlockLink.focus();
}

let selectedLesson = null;
for (const button of lessons) {
  button.setAttribute('aria-pressed', 'false');
  button.addEventListener('click', async () => {
    selectedLesson = button;
    const id = button.dataset.lesson;
    if (Number(id) > 2) {
      const paid = await access;
      if (selectedLesson !== button) return;
      if (paid !== true) { showAccess(paid); return; }
    }
    for (const option of lessons) option.setAttribute('aria-pressed', String(option === button));
    player.hidden = false;
    videoError.hidden = true;
    videoTitle.textContent = button.textContent;
    video.src = `/api/media/study/mechanics-v1/${id}.mp4`;
    player.scrollIntoView({ block: 'nearest' });
    video.focus();
  });
}
video.addEventListener('error', () => { videoError.hidden = false; });
for (const link of document.querySelectorAll('[data-paid-file]')) {
  link.addEventListener('click', async event => {
    if (confirmedAccess === true) return;
    event.preventDefault();
    const paid = await access;
    if (paid === true) location.assign(link.href);
    else showAccess(paid);
  });
}

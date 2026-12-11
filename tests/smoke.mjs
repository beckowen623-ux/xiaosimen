// 核心转化链路与工程完整性自动冒烟检查：node tests/smoke.mjs
// 用于多 AI（Claude / Codex / Antigravity / Gemini）轮流改代码后、推送 main 前防回归。
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const ok = [];
const check = (cond, passMsg, failMsg) => {
  if (cond) ok.push(passMsg);
  else errors.push(failMsg);
};
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

// 1. 全量前端脚本与 Cloudflare Functions 语法检查
const classicJs = ['app.js', 'national-exams.js', 'knowledge.js', 'key-points.js', 'print-help.js', 'lab-x4m.js', 'lab-yy.js', 'data/yy-lab-data.js', 'data/key-points-supplement-20261207.js', 'data/final-review-sheet.js', 'referrals.js', 'share-offer.js', 'sw.js'];
for (const rel of classicJs) {
  try {
    new vm.Script(read(rel), { filename: rel });
    ok.push(`语法通过: ${rel}`);
  } catch (e) {
    errors.push(`语法错误 ${rel}: ${e.message}`);
  }
}

const moduleJs = [
  'functions/_middleware.js',
  'functions/_share.js',
  'functions/_referrals.js',
  'functions/api/track.js',
  'functions/api/_stats.js',
  'functions/api/config.js',
  'functions/api/media/[[path]].js',
  'functions/_pay.js',
];
for (const rel of moduleJs) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) continue;
  try {
    execFileSync(process.execPath, ['--check', '--input-type=module'], {
      input: fs.readFileSync(full, 'utf8'),
      stdio: ['pipe', 'pipe', 'pipe'],
    });
    ok.push(`ESM 语法通过: ${rel}`);
  } catch (e) {
    errors.push(`ESM 语法错误 ${rel}: ${e.stderr?.toString() || e.message}`);
  }
}

// 2. 首页与核心转化弹窗 DOM 结构防回归
const indexHtml = read('index.html');
check(indexHtml.includes('id="unlockDialog"'), '购买弹窗 #unlockDialog 存在', 'index.html 缺少 #unlockDialog');
check(indexHtml.includes('aria-label="关闭购买窗口"'), '购买弹窗关闭按钮存在', 'index.html 购买弹窗缺少关闭按钮');
check(indexHtml.includes('id="directPayHint"') && indexHtml.includes('爱发电官方收银台') && indexHtml.includes('id="ratingProofBtn"'), '购买弹窗含收银台说明及真实卖家评价', 'index.html 缺少收银台说明或真实卖家评价');
check(indexHtml.includes('王者荣耀速度飞车'), '闲鱼保底用户名保留完整', 'index.html 丢失了闲鱼保底用户名');
check(indexHtml.includes('id="cloudSyncBox"') && indexHtml.includes('id="cloudSaveBtn"') && indexHtml.includes('id="cloudLoadBtn"'),
  '进度管理云端同步模块完整', 'index.html 缺少云端同步模块元素');
check(indexHtml.includes("updateViaCache: 'none'"), 'Service Worker 注册启用 updateViaCache: none', 'index.html 注册 SW 未设置 updateViaCache: none');
check(!indexHtml.includes('213 条'), 'index.html 已清除旧的 213 条表述', 'index.html 仍残留旧的 213 条表述');
check(indexHtml.includes('href="./lab-yy.html"'), 'index.html 顶栏包含语英工坊入口', 'index.html 顶栏缺少 lab-yy.html 入口');
check(read('app.js').includes('function readLabsBackup('), '进度备份已接入两座实验室通关进度', 'app.js 缺少 readLabsBackup');

// 3. 考点速记页文案一致性与脱敏防回归
const kpHtml = read('key-points.html');
check(!kpHtml.includes('小四门 + 英语'), '考点速记页副标题与实际 4 科一致', 'key-points.html 仍包含未上线的「小四门 + 英语」');
check(kpHtml.includes('id="pointTopic"'), '考点速记页包含专题筛选下拉框 #pointTopic', 'key-points.html 缺少 #pointTopic');
check(kpHtml.includes('id="pointMustBar"') && kpHtml.includes('id="pointMustBtn"'), '考点速记页包含考前必背直达条与筛选开关', 'key-points.html 缺少 #pointMustBar 或 #pointMustBtn');
check(['grade7', 'grade8-9'].every(group => kpHtml.includes(`./data/key-points-${group}-main3-v2.js`)) &&
  ['sprintStage: \'7-up\'', 'data-sprint-stage', 'data-sprint-print', 'data-sprint-must'].every(marker => read('app.js').includes(marker)),
  '七上至九上共用冲刺卷与必背卡入口', '缺少册次切换、冲刺卷按钮或必背卡数据脚本');
{
  const scanFiles = ['index.html', 'app.js', 'key-points.html', 'key-points.js', 'lab-yy.html', 'lab-yy.js', 'data/key-points-yuwen.js', 'data/key-points-yingyu.js', 'data/key-points-lishi.js', 'data/key-points-dili.js', 'data/key-points-shengwu.js', 'data/key-points-supplement-20261207.js', 'data/yy-lab-data.js'];
  const badHits = [];
  for (const rel of scanFiles) {
    const txt = read(rel);
    if (/(校本作业|校本手册|座号：|\u5ef6\u5b89\u4e2d\u5b66)/.test(txt)) badHits.push(rel);
  }
  check(badHits.length === 0, '语文与历史数据及前端页面零校本/学校名称泄露', `发现未脱敏标识：${badHits.join(', ')}`);
}

// 4. app.js 试做转化闭环、埋点与云端同步防回归
const appJs = read('app.js');
check(appJs.includes('function isTrialSliceSession()'), '试做结束转化闭环 isTrialSliceSession 存在', 'app.js 缺少 isTrialSliceSession()，可能导致试做结束静默回首页');
check(appJs.includes("trackVisit('buy_click')") && appJs.includes("trackVisit('copy_code')") && appJs.includes("trackVisit('redeem_success')"),
  '核心成交漏斗埋点调用完整', 'app.js 缺少 buy_click / copy_code / redeem_success 埋点调用');
check(appJs.includes("unlockDialog.scrollTop = 0;"), '购买弹窗打开时自动置顶', 'app.js openUnlock 缺少 scrollTop 置顶');
check(appJs.includes("fetch('/api/access/backup'"), '前端云端错题本同步已接入', 'app.js 缺少 /api/access/backup 请求');
check(appJs.includes('access-value-line') && appJs.includes('开通完整版 ¥99.9'), '首页转化横幅含核心权益与主 CTA', 'app.js 缺少首页转化横幅权益文案');
check(!indexHtml.includes('119.8') && !appJs.includes('119.8'), '前端零泄露团长私信底价', '前端不应出现团长私信底价 119.8');
check(!indexHtml.includes('xiaosimen_friend') && !appJs.includes('xiaosimen_friend') && !read('functions/_pay.js').includes('xiaosimen_friend'), '已移除 xiaosimen_friend 直付档位', '不应残留 xiaosimen_friend');
check(appJs.includes('async function openScorePoster(') && appJs.includes('id="analysisPosterBtn"') && read('functions/api/_stats.js').includes('"score_poster"'), '成绩单与学情诊断海报及埋点完整', '缺少成绩单/学情诊断海报或 score_poster 埋点');
check(indexHtml.includes('id="claimConfirmDialog"') && appJs.includes('function confirmFreeClaim('), '免费整卷领取使用站内弹窗避免 WebView 拦截', '缺少 #claimConfirmDialog 或 confirmFreeClaim');
check(appJs.includes('data-mark-poster') && appJs.includes('data-mark-upsell'), '纸上登记完成后含弱项处方、海报与转化引导', 'showEarlybirdMark 缺少海报或转化引导');
check(appJs.includes('home-section-head') && appJs.includes('function rerenderHomeInPlace('), '首页三大分区与防跳屏原地重绘逻辑完整', 'app.js 缺少首页分区或 rerenderHomeInPlace');
check(fs.existsSync(path.join(root, 'assets/hero-scholar-desk.webp')) && appJs.includes('hero-scholar-desk.webp'), '现代书卷风首屏插画存在且已引用', '缺少首屏定制插画 hero-scholar-desk.webp');
check(!read('national-exams.js').includes('app.hideSearch()'), '全国真题页保留顶栏「找题」入口', 'national-exams.js 不应隐藏顶栏找题入口');

// 5. 后端规则与风控护栏防回归
const mwJs = read('functions/_middleware.js');
check(/const MAX_DEVICES\s*=\s*3;/.test(mwJs), '设备激活上限为 3 台', 'functions/_middleware.js 中 MAX_DEVICES 不为 3');
check(mwJs.includes('"/api/access/backup"') && mwJs.includes('async function progressBackup'), '后端云端备份接口 /api/access/backup 存在', 'functions/_middleware.js 缺少 /api/access/backup');
check(mwJs.includes('/api/pay/') && read('functions/_pay.js').includes('export async function handlePay'), '网页直付统一路由 /api/pay/* 存在', '缺少网页直付路由或 functions/_pay.js');

const statsJs = read('functions/api/_stats.js');
for (const ev of ['buy_click', 'copy_code', 'redeem_success']) {
  check(statsJs.includes(`"${ev}"`), `埋点白名单含 ${ev}`, `functions/api/_stats.js 缺少埋点 ${ev}`);
}

const shareJs = read('functions/_share.js');
check(shareJs.includes('RATE_LIMITED'), '分享接口 /api/share/me 含 IP 防刷限流', 'functions/_share.js 缺少 RATE_LIMITED 防刷限流');

// 6. 全国真题目录原卷/答案 WebP 图片零死链检查
const catSandbox = { window: {} };
vm.createContext(catSandbox);
vm.runInContext(read('data/national-catalog.js'), catSandbox, { filename: 'data/national-catalog.js' });
const papers = catSandbox.window.NATIONAL_CATALOG?.papers || [];
let imgCount = 0;
let missingImgs = [];
for (const p of papers) {
  for (const field of ['pages', 'answerPages']) {
    for (const rel of p[field] || []) {
      imgCount++;
      const cleanRel = String(rel).replace(/^\.\//, '');
      const full = path.join(root, cleanRel);
      if (!fs.existsSync(full) || fs.statSync(full).size === 0) missingImgs.push(`${p.id}: ${rel}`);
    }
  }
}
check(missingImgs.length === 0 && imgCount > 0,
  `全库原卷与答案图片零死链（共 ${imgCount} 页）`,
  `发现 ${missingImgs.length} 张缺失或空图片：${missingImgs.slice(0, 5).join(', ')}`);
check(papers.filter(p => !p.earlybird && !p.sync && !p.claude && p.subject === 'dili' && p.pages?.length).length >= 10,
  '全国真题库地理可打印原卷 ≥ 10 套',
  '全国真题库地理可打印原卷数量不足');
check(papers.filter(p => !p.earlybird && !p.sync && !p.claude && p.subject === 'shengwu' && p.pages?.length).length >= 8,
  '全国真题库生物可打印原卷 ≥ 8 套',
  '全国真题库生物可打印原卷数量不足');
check(new Set(papers.filter(p => !p.earlybird && !p.sync && !p.claude && p.region === '福建' && p.year === 2025).map(p => p.subject)).size === 9,
  '2025 福建中考全 9 科真题集齐',
  '2025 福建中考未集齐 9 科');
check(fs.existsSync(path.join(root, 'assets/audio/fj-2025-english.mp3')) && papers.some(p => p.id === 'fj-2025-english' && p.audio),
  '2025 福建英语真题听力音频存在且已挂载',
  '缺少 2025 福建英语真题听力音频或目录未挂载');
check(appJs.includes('function nationalShowcaseCardHTML(') && appJs.includes('data-home-tab="papers" data-home-target="nationalShowcaseTitle"') && !appJs.includes('if (!isNinth()) return `<details class="card fold-row subject-later">'),
  '全国真题卷已全年级显眼开放（含首屏 Hero 与同步真题大卡，取消初三隐藏门禁）',
  '全国真题卷入口缺失或仍存在非初三隐藏门禁');
const homeTop = appJs.slice(appJs.indexOf('function homeTopHTML()'), appJs.indexOf('function weeklyCardHTML('));
const directCards = [...homeTop.matchAll(/class="home-print-card\b/g)];
check(appJs.includes("homeTab: 'papers'") && homeTop.includes('href="./key-points.html"') &&
  homeTop.includes('data-home-tab="kp" data-home-target="knowledgeHome"') && directCards.length === 4 &&
  homeTop.slice(directCards[3].index).includes('href="./lab-x4m.html?tab=studio"') &&
  homeTop.indexOf('finalSprintCardHTML()') > directCards[3].index &&
  homeTop.indexOf('X4MPrintHelp?.html()') > homeTop.indexOf('finalSprintCardHTML()'),
  '首页前三项 A4 入口、历史演播室、期末冲刺和打印提示顺序正确', '首页直达入口或打印提示顺序异常');
check(['app.js', 'national-exams.js', 'referrals.js', 'knowledge.js', 'key-points.js'].every(file => read(file).includes('window.X4MPrintHelp?.html()')) &&
  read('print-help.js').includes('复制本站网址发电脑') && read('tools/stage_pages_release.mjs').includes('"print-help.js"'),
  '首屏及纸卷、补缺卷、默写纸共享打印帮助', '打印帮助缺少入口或发布文件');
check(!/freeWayHTML|3 人拼团|3 人团/.test(appJs), '首页没有旧拼团入口', '首页残留旧拼团提示');

// 7. EdgeOne 真实访客 IP（clientIp）在 networkHash（免费整卷）与兑换码限流中生效
const { onRequest: middlewareOnRequest } = await import(new URL('../functions/_middleware.js', import.meta.url).href);
const eoSecret = 'e'.repeat(64);
const freeUses = [];
const redeemFailures = [];
const mockDb = {
  prepare(sql) {
    return {
      bind(...args) {
        return {
          async first() {
            if (sql.includes('COUNT(*) AS n FROM redeem_failures')) {
              const [ip] = args;
              return { n: redeemFailures.filter(r => r.ip === ip).length };
            }
            return null;
          },
          async all() {
            if (sql.includes('FROM free_paper_uses')) {
              const [net] = args;
              return { results: freeUses.filter(r => r.net === net) };
            }
            return { results: [] };
          },
          async run() {
            if (sql.includes('INSERT OR IGNORE INTO free_paper_uses')) {
              const [net, , kind, paper_id, paper_title] = args;
              if (!freeUses.some(r => r.net === net && r.kind === kind)) {
                freeUses.push({ net, kind, paper_id, paper_title });
              }
            } else if (sql.includes('INSERT INTO redeem_failures')) {
              const [ip] = args;
              redeemFailures.push({ ip });
            }
            return { meta: { changes: 1 } };
          },
        };
      },
    };
  },
};
// 7a. 暗号正确时，不同 EO-Connecting-IP 即使共用同一 CF-Connecting-IP 也互不拦截（免费整卷）
const freeReq1 = new Request('https://x4m.cc.cd/api/access/free-use', {
  method: 'POST',
  headers: { 'content-type': 'application/json', 'X-EO-Origin-Secret': eoSecret, 'EO-Connecting-IP': '1.1.1.1', 'CF-Connecting-IP': '43.174.246.116' },
  body: JSON.stringify({ kind: 'phone', paperId: 'paper-a', title: 'A' }),
});
const freeRes1 = await middlewareOnRequest({ request: freeReq1, env: { DB: mockDb, EO_ORIGIN_SECRET: eoSecret }, next: () => new Response('next') });
const freeReq2 = new Request('https://x4m.cc.cd/api/access/free-use', {
  method: 'POST',
  headers: { 'content-type': 'application/json', 'X-EO-Origin-Secret': eoSecret, 'EO-Connecting-IP': '2.2.2.2', 'CF-Connecting-IP': '43.174.246.116' },
  body: JSON.stringify({ kind: 'phone', paperId: 'paper-b', title: 'B' }),
});
const freeRes2 = await middlewareOnRequest({ request: freeReq2, env: { DB: mockDb, EO_ORIGIN_SECRET: eoSecret }, next: () => new Response('next') });
check(freeRes1.status === 200 && freeRes2.status === 200,
  '免费整卷 networkHash 在暗号匹配时按 EO-Connecting-IP 区分不同访客',
  `free-use 预期均为 200，实际 ${freeRes1.status} / ${freeRes2.status}`);
// 7b. 暗号错误时，伪造 EO-Connecting-IP 必须回退到 CF-Connecting-IP（同 CF IP 被拦截）
const freeReqSpoof1 = new Request('https://x4m.cc.cd/api/access/free-use', {
  method: 'POST',
  headers: { 'content-type': 'application/json', 'X-EO-Origin-Secret': 'wrong', 'EO-Connecting-IP': '3.3.3.3', 'CF-Connecting-IP': '9.9.9.9' },
  body: JSON.stringify({ kind: 'phone', paperId: 'paper-c', title: 'C' }),
});
await middlewareOnRequest({ request: freeReqSpoof1, env: { DB: mockDb, EO_ORIGIN_SECRET: eoSecret }, next: () => new Response('next') });
const freeReqSpoof2 = new Request('https://x4m.cc.cd/api/access/free-use', {
  method: 'POST',
  headers: { 'content-type': 'application/json', 'X-EO-Origin-Secret': 'wrong', 'EO-Connecting-IP': '4.4.4.4', 'CF-Connecting-IP': '9.9.9.9' },
  body: JSON.stringify({ kind: 'phone', paperId: 'paper-d', title: 'D' }),
});
const freeResSpoof2 = await middlewareOnRequest({ request: freeReqSpoof2, env: { DB: mockDb, EO_ORIGIN_SECRET: eoSecret }, next: () => new Response('next') });
check(freeResSpoof2.status === 409,
  '免费整卷 networkHash 在暗号错误时回退 CF-Connecting-IP（防伪造）',
  `暗号错误时预期 409，实际 ${freeResSpoof2.status}`);
// 7c. 兑换码失败限流：暗号正确记录 EO-Connecting-IP，暗号错误记录 CF-Connecting-IP
const redeemGood = new Request('https://x4m.cc.cd/api/access/redeem', {
  method: 'POST',
  headers: { 'content-type': 'application/json', 'X-EO-Origin-Secret': eoSecret, 'EO-Connecting-IP': '5.5.5.5', 'CF-Connecting-IP': '43.174.246.116' },
  body: JSON.stringify({ code: 'INVALID-CODE-1' }),
});
await middlewareOnRequest({ request: redeemGood, env: { DB: mockDb, EO_ORIGIN_SECRET: eoSecret }, next: () => new Response('next') });
const redeemBad = new Request('https://x4m.cc.cd/api/access/redeem', {
  method: 'POST',
  headers: { 'content-type': 'application/json', 'X-EO-Origin-Secret': 'wrong', 'EO-Connecting-IP': '6.6.6.6', 'CF-Connecting-IP': '8.8.8.8' },
  body: JSON.stringify({ code: 'INVALID-CODE-2' }),
});
await middlewareOnRequest({ request: redeemBad, env: { DB: mockDb, EO_ORIGIN_SECRET: eoSecret }, next: () => new Response('next') });
check(redeemFailures.map(r => r.ip).join(',') === '5.5.5.5,8.8.8.8',
  '兑换码限流在暗号正确/错误时分别记录 EO-Connecting-IP 与 CF-Connecting-IP',
  `redeem_failures 实际记录: ${redeemFailures.map(r => r.ip).join(',')}`);

// 演播室路径与 L3 讲解均复用只读 R2 路由，视频分段请求不应下载整段。
const { onRequestGet: mediaGet, onRequestHead: mediaHead } = await import(new URL('../functions/api/media/%5B%5Bpath%5D%5D.js', import.meta.url));
const mediaCalls = [];
const mediaObject = { size: 12, httpEtag: '"test-video"', writeHttpMetadata: h => h.set('Content-Type', 'video/mp4') };
const mediaEnv = { MEDIA: {
  head: async key => { mediaCalls.push([key]); return mediaObject; },
  get: async (key, options) => {
    mediaCalls.push([key, options?.range]);
    return { ...mediaObject, body: new Uint8Array(options?.range?.length || mediaObject.size) };
  },
} };
const mediaContext = (key, options) => ({
  request: new Request('https://x4m.cc.cd/api/media/' + key, options),
  env: mediaEnv, params: { path: key.split('/') },
});
const clipKey = 'videos/l3/final-7up-math-l3-2026-q09.mp4';
const piece = await mediaGet(mediaContext(clipKey, { headers: { Range: 'bytes=2-5' } }));
const clipHead = await mediaHead(mediaContext(clipKey, { method: 'HEAD' }));
const showHead = await mediaHead(mediaContext('shows/show-01.mp4', { method: 'HEAD' }));
const blockedMedia = await mediaGet(mediaContext('videos/l3/private.mp4'));
const blockedQuestion = await mediaGet(mediaContext('videos/l3/final-7up-math-l3-2026-q10.mp4'));
check(piece.status === 206 && piece.headers.get('Content-Range') === 'bytes 2-5/12' &&
  (await piece.arrayBuffer()).byteLength === 4 && mediaCalls[1]?.[1]?.offset === 2 &&
  clipHead.headers.get('Content-Type') === 'video/mp4' && clipHead.status === 200 &&
  showHead.status === 200 && blockedMedia.status === 404 && blockedQuestion.status === 404 && mediaCalls.length === 4,
  'R2 讲解视频支持分段播放、兼容演播室并拒绝任意路径', 'L3 或演播室的 R2 媒体路由异常');

const finalPaperId = 'final-7up-math-l3-2026';
const finalPaperScript = read('data/national/' + finalPaperId + '.js');
const finalPaperRequest = (pathname, { session = false, expired = false, method = 'GET', body } = {}) => {
  const env = {
    ASSETS: { fetch: async () => new Response(finalPaperScript) },
    DB: { prepare: () => ({ bind: () => ({ first: async () => ({
      id: 1, expires_at: expired ? '2020-01-01T00:00:00Z' : null,
    }) }) }) },
  };
  const headers = session ? { Cookie: 'xiaosimen_access=test-session' } : {};
  return middlewareOnRequest({
    request: new Request('https://x4m.cc.cd' + pathname, { headers, method, body }),
    env, next: () => new Response('complete', { headers: { 'Cache-Control': 'public, max-age=86400' } }),
  });
};
const previewPath = '/api/access/final-paper/' + finalPaperId;
const guest = await finalPaperRequest(previewPath);
const guestPaper = (await guest.json()).questions;
const paid = await finalPaperRequest(previewPath, { session: true });
const paidPaper = (await paid.json()).questions;
const expiredPaper = (await (await finalPaperRequest(previewPath, {session: true, expired: true})).json()).questions;
const freeFinal = await finalPaperRequest('/api/access/free-use', {
  method: 'POST', body: JSON.stringify({ paperId: finalPaperId, kind: 'print' }),
});
check(guestPaper.length === 1 && guestPaper[0].explanation && !guestPaper[0].videoUrl && !guestPaper[0].videoScript &&
  paidPaper.length === 9 && paidPaper[0].videoUrl && paid.headers.get('Cache-Control') === 'no-store' &&
  expiredPaper.length === 1 && freeFinal.status === 403,
  '冲刺样题有解析，整卷凭有效开通会话访问且不占用旧免费名额', '冲刺卷访问分层异常');

const studyPrefix = '/api/media/study/mechanics-v1/';
const studySampleFiles = ['sample.pdf', 'sample-student.pdf', 'sample-answers.pdf'];
const studyOpen = await Promise.all(['01.mp4', '02.mp4', ...studySampleFiles].map(file => finalPaperRequest(studyPrefix + file)));
const studySampleHeads = await Promise.all(studySampleFiles.map(file => mediaHead(mediaContext('study/mechanics-v1/' + file, { method: 'HEAD' }))));
const studyPaidFiles = ['03.mp4', '10.mp4', 'practice.pdf', 'review.pdf', 'answers.pdf'];
const studyLocked = await Promise.all(studyPaidFiles.map(file => finalPaperRequest(studyPrefix + file)));
const studyPaid = await Promise.all(studyPaidFiles.map(file => finalPaperRequest(studyPrefix + file, { session: true })));
const studyExpired = await finalPaperRequest(studyPrefix + '10.mp4', { session: true, expired: true });
const studyRange = await mediaGet(mediaContext('study/mechanics-v1/01.mp4', { headers: { Range: 'bytes=0-3' } }));
const studyUnknown = await mediaGet(mediaContext('study/mechanics-v1/11.mp4'));
check(studyOpen.every(r => r.status === 200) && studySampleHeads.every(r => r.status === 200) && studyLocked.every(r => r.status === 403) &&
  studyPaid.every(r => r.status === 200 && r.headers.get('Cache-Control') === 'private, no-store') &&
  studyExpired.status === 403 && studyRange.status === 206 && studyUnknown.status === 404,
  '从零自学的试听、付费短课、讲练权限及分段视频正确', '从零自学媒体路径或访问权限异常');

const studioSandbox = { window: {} };
vm.runInNewContext(read('data/x4m-shows.js'), studioSandbox);
const historyReady = studioSandbox.window.X4M_SHOWS.filter(s => s.subject === 'lishi' && s.status === 'ready');
const privatePaths = ['/data/national/' + finalPaperId + '-0123456789.js', '/data/national/' + finalPaperId + '.js',
  ...historyReady.map(show => show.videoUrl), '/api/media/videos/l3/final-7up-math-l3-2026-q01.mp4'];
const privateSignals = await Promise.all(privatePaths.map(async pathname => {
  const denied = await finalPaperRequest(pathname);
  const allowed = await finalPaperRequest(pathname, { session: true });
  return denied.status === 403 && allowed.ok && allowed.headers.get('Cache-Control') === 'private, no-store';
}));
const publicClip = await finalPaperRequest('/api/media/shows/show-ls-06-preview-180s.mp4');
check(privateSignals.every(Boolean) && publicClip.ok && historyReady.length >= 7 &&
  historyReady.every(s => s.freePreviewSec === 180 && s.previewUrl?.endsWith('-preview-180s.mp4')) &&
  JSON.parse(read('_routes.json')).include.includes('/data/national/final-*'),
  '历史试看三分钟，完整媒体和旧试卷路径需登录', '完整试卷或视频路由授权失效');

console.log(`SMOKE CHECKS: ${ok.length} 通过，${errors.length} 失败`);
if (errors.length) {
  for (const e of errors) console.error(' - FAIL:', e);
  process.exit(1);
}
console.log('PASS: 全部冒烟检查通过');

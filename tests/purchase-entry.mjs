import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = path => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const app = read('app.js');
const code = app.match(/function readPurchaseEntry\(href\) \{[\s\S]*?\n\}/)?.[0];
assert.ok(code, '购买入口应解释并验证专题返回地址');
const { readPurchaseEntry } = vm.runInNewContext(code + '; ({readPurchaseEntry})', { URL });
const home = 'https://x4m.cc.cd/';
const returnPath = '/key-points?subject=yingyu&book=8-up&must=1';
const entry = (back, action = 'plans') => home + '?' + new URLSearchParams({ buy: action, back });
assert.equal(readPurchaseEntry(entry(returnPath)).back, returnPath);
assert.equal(readPurchaseEntry(entry(returnPath, 'claim')).action, 'claim');
assert.equal(readPurchaseEntry(home), null);
assert.equal(readPurchaseEntry(entry(returnPath, 'invalid')), null);
for (const back of ['//other.example/', '/\\%', 'https://other.example/key-points', '/api/pay/config', '/key-points?buy=plans']) {
  assert.equal(readPurchaseEntry(entry(back)).back, '');
}
const html = read('index.html');
const dialog = html.slice(html.indexOf('id="unlockDialog"'));
assert.ok(dialog.indexOf('id="schoolOffer"') < dialog.indexOf('id="ratingProofBtn"'), '方案必须排在好评之前');
assert.ok(dialog.indexOf('id="ratingProofBtn"') < dialog.indexOf('id="trialOffer"'), '好评应紧贴永久版');
assert.ok(dialog.indexOf('id="trialOffer"') < dialog.indexOf('id="shareSaveFold"'), '月卡必须排在优惠说明之前');
assert.match(dialog, /data-direct-pay="xiaosimen_full" hidden>微信 \/ 支付宝立即开通<\/button>\s*<p[^>]+id="directPayHint"[^>]*>支持微信\/支付宝/);
assert.match(dialog, /<summary>微信\/支付宝无法支付？改用闲鱼担保购买<\/summary>/);
assert.match(dialog, /<summary>查看拼团 \/ 分享 \/ 双题库优惠<\/summary>/);
for (const sku of ['xiaosimen_full', 'xiaosimen_trial', 'xiaosimen_share', 'bundle', 'upgrade', 'upgrade_share']) {
  assert.ok(dialog.includes(`data-direct-pay="${sku}"`), '缺少现有支付 SKU ' + sku);
}
assert.match(dialog, /<section id="shareOffer">[\s\S]*?<div data-share-offer /);
const faq = dialog.match(/<details class="buy-faq[^"]*">([\s\S]*?)<\/details>/)?.[1];
assert.equal(faq?.match(/<dt>/g)?.length, 3);
assert.match(faq, /优先微信\/支付宝直付秒开，也支持闲鱼担保下单/);
const copy = app.match(/function purchaseCopy\(context\) \{[\s\S]*?\n\}/)?.[0];
assert.ok(copy, '购买标题需根据来源变化');
const purchaseCopy = vm.runInNewContext(copy + '; purchaseCopy', {
  loadProgress: () => ({ banks: { a: { wrong: true }, b: { wrong: false }, c: { wrong: true } } }),
});
assert.match(purchaseCopy({ kind: 'video', title: '洋务运动' }).title, /洋务运动.*试看/);
assert.match(purchaseCopy({ kind: 'selftest', title: '八上物理', count: 4 }).reason, /4 道/);
assert.match(purchaseCopy({ kind: 'wrong' }).title, /2 道错题/);
assert.match(purchaseCopy({ kind: 'cloud' }).title, /同步/);
assert.match(read('lab-x4m.js'), /previewKind=video&(?:amp;)?preview=/);
for (const file of ['key-points.js', 'lab-yy.js', 'lab-x4m.js']) {
  assert.match(read(file), /buy=plans/, file + ' 应能直接打开购买');
}
console.log('PASS: 专题直达购买、返回路径限制、两种主要方案优先');

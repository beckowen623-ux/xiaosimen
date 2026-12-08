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
assert.ok(dialog.indexOf('id="trialOffer"') < dialog.indexOf('id="shareSaveFold"'), '月卡必须排在优惠说明之前');
for (const file of ['key-points.js', 'lab-yy.js', 'lab-x4m.js']) {
  assert.match(read(file), /buy=plans/, file + ' 应能直接打开购买');
}
console.log('PASS: 专题直达购买、返回路径限制、两种主要方案优先');

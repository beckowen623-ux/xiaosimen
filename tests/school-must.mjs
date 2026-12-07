import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const readSource = p => read(p).replace(/\r\n/g, '\n');
const runtime = 'data/key-points-supplement-20261207.js';
assert.ok(fs.existsSync(path.join(root, runtime)), '学校必背补充数据应当能够随页面加载');
const source = JSON.parse(read('supplement-src/must-20261207.json'));
const manifest = JSON.parse(read('tools/school-must-manifest.json'));
const originalSubjects = ['yuwen', 'yingyu', 'daode', 'lishi', 'dili', 'shengwu'];
const ctx = {window:{}};
vm.createContext(ctx);
for (const s of originalSubjects) vm.runInContext(read(`data/key-points-${s}.js`), ctx);
const before = JSON.parse(JSON.stringify(ctx.window.XIAOSIMEN_KEY_POINTS));
vm.runInContext(read(runtime), ctx);
const banks = ctx.window.XIAOSIMEN_KEY_POINTS;
const all = Object.values(banks).flatMap(b => b.items);
const byId = new Map(all.map(item => [item.id, item]));
assert.equal(byId.size, all.length, '全部考点ID唯一');
for (const item of all) if (item.evidence) assert.doesNotMatch(item.evidence,/第(?:第|总览)/,'来源课次不应重复添加“第”');
const growthEssay = byId.get('yingyu-sm26-growth-essay');
assert.ok(growthEssay.reciteRule,'完整英语范文须有关键表达挖空版本');
assert.equal(growthEssay.reciteRule.replace(/[“”]/g,''),growthEssay.rule,'英语挖空标记不能改变原范文内容');
assert.ok((growthEssay.reciteRule.match(/“[^”]+”/g)||[]).length>=7,'范文应至少覆盖七个核心表达');
assert.equal(source.sources.length, 15, '15份文件都有处理记录');
assert.equal(new Set(source.sources.map(s=>s.sha256)).size,14,'重复文件按内容合并');
for(const item of source.items) {
  assert.equal(byId.get(item.id)?.must,true,`${item.id}必须进入必背筛选`);
  for(const key of ['title','topic','mnemonic','rule','pitfall','question','answer']) assert.ok(item[key]?.trim(),`${item.id}缺${key}`);
  for(const ref of item.refs) assert.ok(banks[item.subject].sources[ref],`${item.id}来源${ref}存在`);
}
for(const id of source.promoteIds) assert.equal(byId.get(id)?.must,true,`${id}既有覆盖卡标星`);
for(const id of source.promoteIds) assert.ok(source.coverage.some(c=>c.ids.includes(id)),`${id}复用标星须能追溯到本批资料`);
for(const [s,b] of Object.entries(before)) {
  assert.deepEqual(Array.from(banks[s].items.slice(0,b.items.length), x=>x.id), b.items.map(x=>x.id),'既有卡片顺序不变');
  for(const old of b.items) {
    const expected=structuredClone(old);
    if(source.promoteIds.includes(old.id)) expected.must=true;
    const fix=source.overrides.find(o=>o.id===old.id);
    if(fix) Object.assign(expected,fix.patch);
    assert.deepEqual(JSON.parse(JSON.stringify(byId.get(old.id))),expected,`${old.id}仅允许声明的标星或勘误`);
  }
}
const count=all.length;
vm.runInContext(read(runtime),ctx);
assert.equal(Object.values(banks).flatMap(b=>b.items).length,count,'重复加载不重复追加');
for(const [file,hash] of Object.entries(manifest.protectedFiles)) assert.equal(createHash('sha256').update(readSource(file)).digest('hex'),hash,`${file}保持不变`);
assert.equal(createHash('sha256').update(readSource('app.js').split('// ---------- 界面 ----------')[0]).digest('hex'),manifest.appCoreSha256,'刷题进度、队列与试用核心逻辑保持不变');
for(const row of source.coverage) {
  assert.ok(row.ids.length,`${row.source}覆盖不为空`);
  for(const id of row.ids) {
    assert.equal(byId.get(id)?.must,true,`${row.source}覆盖目标${id}必须标星`);
    assert.equal(byId.get(id)?.stage,'8-up',`${row.source}在八上筛选下仍须可见：${id}`);
  }
}
for(let p=1;p<=119;p++) assert.ok(source.coverage.some(c=>c.source==='s09'&&c.pages?.includes(p)),`119页手册第${p}页有覆盖去向`);
for(const s of ['s07','s14']) for(let n=1;n<=21;n++) assert.ok(source.coverage.some(c=>c.source===s&&c.sections?.includes(`第${n}课`)),`${s}第${n}课有覆盖去向`);
for(const s of source.sources) assert.ok(source.coverage.some(c=>c.source===s.key),`${s.key}有处理去向`);
assert.ok(all.filter(x=>x.id.startsWith('physics-sm26-')).length>=6,'物理眼睛讲义有独立必背内容');
const html=read('key-points.html');
assert.ok(html.indexOf(runtime)<html.indexOf('./key-points.js?'),'补充数据在页面逻辑之前加载');
assert.match(read('key-points.js'),/physics:\s*\{/,'物理支持筛选与深链');
const publicText=read(runtime);
assert.ok(!/(延安中学|福州延安|校本作业|校本手册|座号|[A-Z]:\\)/.test(publicText),'公开数据已脱敏');
assert.ok(!publicText.includes('**'),'新增内容不包含未渲染的Markdown标记');
assert.equal(manifest.counts.added,source.items.length);
assert.equal(manifest.counts.total,count);
console.log(`PASS: 学校资料15份/14份不同内容，新增${source.items.length}卡，总计${count}卡；旧数据保护、逐页覆盖、全量标星和幂等加载通过。`);

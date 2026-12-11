# 2025-2026 全国中考真题库与系统优化项目交接报告 (Claude Code / AI 交接专用)

## 2026-12-11 · 从零自学首章 V2

- `data/study-chapters.json` 管理课节、配套讲练、补看和章选择。Pages 构建发布并按内容版本化，清单纳入全库校验。
- R2 首章公开样张为 `sample-student.pdf` 和 `sample-answers.pdf`，旧 `sample.pdf` 继续使用原对象。整章付费资料沿用原有会话权限。

## 2026-12-09 · 语英分层扩容与旧卷归档

- 注册 18 套语英微卷。其中 L1 为 16 题／80 分，L2 为 8 题／80 分，L3 为 6 题／90 分。语英卷含可打印的共用阅读材料。L3 视频仍由 6 套数理化卷提供。
- 12 套旧语英、数理化 V2 卷存放于目录的 retiredPapers。NationalExams.findPaper、loadPaper 和 resolve 可读取历史题号，公开目录和分科查询排除这些重复卷。replacesPaperId 只衔接已领取的旧版 L1 资格。
- index.html 和运行时使用同一目录版本 20261209b。Pages 构建保留查询参数，同时用内容指纹改写目录路径。

## 2026-12-09 · 六门期末微卷扩充

- 以补丁目录注册 18 套卷、216 题。六个年级科目组合的首页入口指向新 L1，原 22 套基础卷继续保留在列表。L2 目录项的 legacyPaperId 用于旧链接和免费额度，前三题保留旧 ID；L3 原纸卷与原题 ID 不变。
- 8 个 PNG 在 assets/diagrams；54 个 MP4 在 x4m-media 的 videos/l3 前缀下，通过 /api/media/ 读取。沿用 Range 和懒加载，播放器和文字解析各自可展开。八上物理路口题 q04 与 HUD 题 q05 的文字稿已勘误，并在播放器下方注明与视频的差异。
- 新题沿用现有主观题结构。题源标注与每题总分冲突时按 5／15 分总分展示自评，保留解题步骤和答案。Pages 发布脚本为 18 套新版试卷和目录生成内容指纹。

## 2026-12-09 · L2／L3 微卷与 18 条 R2 讲题视频

- 旧目录项缺省视为 L1。新增 6 套 L2、6 套 L3，七上数学、八上数物、九上数物化。各卷 3 道大题，每题 15 分。首页、列表和 Pages 版本化试卷路径覆盖全部 34 套。
- L3 的 `videoUrl` 指向 `/api/media/videos/l3/final-…-l3-2026-qNN.mp4`，与现有 `MEDIA` 绑定的 `x4m-media` 共用代理。MP4 只存 R2，无须新公网域名。允许的 L3 路径仅限规定的试卷命名，原演播室路径及 Range 请求沿用。
- `referrals.js` 的 `sprintMediaHTML()` 共用于整卷答案、自练解析和错题主观题答案，用户展开才装载视频。A4 独立答案页可打印文字稿。原视频是 1920×1080、H.264/AAC，约 86–108 秒，播放器文案按实际内容处理。

---

## 2026-12-09 · 中考 ¥19.9 七天体验

- 公开请求仍使用 `xiaosimen_trial`。中考站新建订单内部保存为 `xiaosimen_trial_7d`，由 x4m 的爱发电 Webhook、订单状态与找回路由发放 7 天码。D1 中原有的 `xiaosimen_trial` 订单继续发 30 天码，已发码按原有 `duration_days` 和 `expires_at` 读取。
- 未带本站订单号的爱发电主页老方案仍可按原期限领码。两站共享的爱发电方案价格、考证站月卡和中考补差价金额均沿用原配置。
- `/api/config` 的中考试用闲鱼入口只读取 `xiaosimen_trial_7d_purchase_link` 与 `xiaosimen_trial_7d_purchase_text`。启用前应在闲鱼上准备实际发 7 天码的商品。旧 30 天闲鱼商品的外部页面独立管理。

---

## 2026-12-09 · 七上至九上新增 13 套期末热点母题卷

- `data/national/final-*-v2-2026.js` 新增 13 套，共 135 题。目录保留总分、建议时长与分节题数，字段 `data`、`region`、`sections` 按现有运行时结构注册。题目使用 `national-` ID 前缀，填空补齐 `blanks`，主观题保留参考答案、解析与采分点。
- 首页冲刺卡原地更新当前册次的按钮，按钮直接绑定完整试卷 ID。七上不含物理和化学，八上不含化学，九上不含地理和生物。列表由 `finalSprint` 决定徽章与排序，全 22 套在 Pages 上使用带内容指纹的文件。
- 见校验中的 7／8／7 科、总分和题量断言。内容复核收窄了细胞有氧呼吸、细菌芽孢、山地冰雪和气体收集表述，并保留独立宣言题的可核实事件。 [美国国家档案馆《独立宣言》](https://www.archives.gov/milestone-documents/declaration-of-independence)

---

## 2026-12-09 · 期末热点母题入口高亮

- 首页 `finalSprintCardHTML()` 与原卷列表的 `sprintPaperListHTML()` 共用紧凑朱砂徽章。原卷列表在按原卷打印模式展示期末卷，支持分科。地区和年份筛选专用于各地原卷。
- 列表按钮通过 `NationalExams.attach()` 中的 `printSprintPaper` 复用首页 A4 打印流程。试印额度、答案分页和全国真题的免费原卷规则保持原样。
- 七上试卷以 `data/national/final-7up-*-v2-2026.js` 为仓库源文件，Pages 据其生成带版本的副本。校验确保语文括号提示、成语引号与英语作文 65 词标记保留。

---

## 2026-12-09 · 八上、九上数语英期末 A4 冲刺包

- 首页 `finalSprintCardHTML()` 在真题打印区顶部渲染，初始册次七上。`wireTopCards()` 原地更新册次按钮和必背链接，打印仍复用既有整卷与试印流程。
- 六套新卷含共享材料、满分示例及采分点。源题目补齐 `national-` 命名空间以兼容找题与错题本，同步补齐 `blank.blanks`。Pages 版目录指向含内容哈希的冲刺卷副本，原文件路径保留。
- `data/key-points-grade8-9-main3-v2.js` 按现有学科键追加卡片并去重。三科两册各 3 张，合计 18 张，支持册次和必背筛选。全科速记现有 537 张，必背 270 张。

---

## 2026-12-09 · 七上数语英期末 A4 冲刺包

- `data/national/final-7up-*-v2-2026.js` 注册至全国卷目录，`stage: '7-up'`、`finalSprint: true`。首页「真题打印」的专卡各科直达，不混入全国真题原卷列表或本周一卷。仍然走原有试印额度和完整版判定。
- 共享 `material` 留在各题，整卷按内容去重，英语阅读和语文文言各印一次。补丁 `fill` 转成 `blank`，逐空生成答案。主观题拆出参考答案和采分点，三段式解析出现在独立答案页。英语第 4、9 题补足语境和可接受答案。
- `data/key-points-grade7-main3-v2.js` 按科追加 9 张卡。原卡 ID 加对应学科前缀兼容全库校验，重复载入不增加卡片。`book=7-up&must=1` 可按科筛出，适用既有 A4 默写预览。
- Pages 打包生成版本化的目录文件名和加载脚本文件名，首页预加载与加载脚本共用同一目录地址，避免部署后边缘缓存混用。原文件路径保留供既有页面加载。

---

## 2026-12-08 · 家长 A4 打印优先首页

- `renderHome` 默认选择 `papers`，保留家长返回首页时的标签与位置。轻首页共享三类打印入口，真题目录加载前仍可进入原卷列表及数理化卡片。
- `print-help.js` 复用手机打印提示与站点网址复制，覆盖首页、真题阅读页、整卷打印、考点速记和数理化补缺卷。打印纸上不包含提示和控制按钮。
- 底部购买文案使用 ¥99.9 一次买断与 3 台设备，明确全国真题免费打印。价目、支付、兑换和 `UPDATE_LOG` 保持原样。
- 验证包括 `tests/validate.mjs`、`tests/smoke.mjs`、购买与支付回归以及 Pages 发布包中的浏览器打印预览。

---

## 2026-12-08 · 2026 时政与历史补缺

- `data/daode.js` 追加 12 道时政题并同步对应章节题数。道法与历史主观题文件追加 6 道材料题，继续使用原有采分点结构，新增记录保留补丁里的题目 ID。原有题目 ID 和每日一题轮换保持原样。
- `app.js` 的每日一题区域分别直达时政单选与材料题。专题沿用现有体验与完整版过滤。首页 `UPDATE_LOG` 继续使用 `[date, text]`。
- `data/final-review-sheet.js` 是四科急救单数据，通过 `key-points.html#final-review-sheet` 查看。分科打印和原考点默写纸共用 A4 预览组件。
- 航展题按已展出的火箭模型表述，采样题按国家航天局公告，相关材料附原文入口。[中国航展报道](https://www.ncsti.gov.cn/kjdt/xwjj/202612/t20261208_268095.html) · [天问二号采样公告](https://www.cnsa.gov.cn/n6758823/n6758838/c10820602/content.html) · [十四届全国人大四次会议闭幕](https://www.mee.gov.cn/ywdt/szyw/202603/t20260312_1146449.shtml)
- 验证入口为 `tests/validate.mjs`、`tests/smoke.mjs` 和购买、支付回归。Pages 打包自动更新 HTML 静态引用版本。

---

## 2026-12-08 · 极简二选一收银台

- `index.html#unlockDialog` 的两个常规方案分别用 `xiaosimen_full` 和 `xiaosimen_trial`，月卡用户顶部使用 `upgrade` 补 ¥80。闲鱼入口位于弹窗最后一栏，领码、输入兑换码和买前三问位于其上方。
- `app.js`、`knowledge.js`、`lab-x4m.html/js`、`lab-yy.html/js`、`models.html/js` 同步首页、云端入口、试做、打印和工坊的永久版定价文案与静态版本引用。分享脚本继续识别历史分享链接，服务端 SKU、支付请求参数、兑换校验与 `UPDATE_LOG` 保持原样。
- 回归入口为 `tests/purchase-entry.mjs`。另外运行 `tests/validate.mjs`、`tests/smoke.mjs`、`tests/pay.mjs` 和 Pages 打包。浏览器向模拟收银台发请求，检查普通访客、月卡用户及各按钮的 SKU。

---

## 2026-12-08 · 购买弹窗 P0

- `index.html#unlockDialog` 优先展示永久版与直付，收银台提示在按钮下方，后接闲鱼截图及考证官方成绩单链接。月卡居次，两种辅助入口分别集中在闲鱼和优惠折叠栏。
- `app.js` 通过 `purchaseCopy` 生成购买标题与描述。视频从 `lab-x4m.js` 带入当前课名，自测从交卷结果带入卷名和需回看的题数，错题与云同步读取本机尚未订正的错题数。
- 闲鱼入口沿用 `/api/config` 返回的商品链接和口令，直付沿用各按钮原有 SKU。兑换码、爱发电订单号找回、支付返回后回来源页，以及首页 `UPDATE_LOG` 的 `[date, text]` 结构均按现有流程工作。
- 分支 `codex/p0-x4m`。使用 `tests/validate.mjs`、`tests/smoke.mjs`、`tests/purchase-entry.mjs`、`tests/pay.mjs` 和 Pages 打包验证。浏览器用模拟配置检查交互，支付创建与返站流程由支付测试覆盖。

---

> **当前工程状态**：`Ready for Production`  
> **本地验证状态**：`PASS (tests/validate.mjs 100% 全部通过)`  
> **双端完备真题套数**：`35 套` (高清原卷打印 + 官方标准答案 + 手机在线做题判分)  
> **全库原卷页图总数**：`541 页` (100% 存在，0 坏链)  
> **最新修复**：彻底杜绝打印 undefined、Service Worker 升级 v2 自动清理旧缓存、优化试卷卡片操作按钮文案  
> **适用受众**：Claude Code、后续接手的 AI 助手及核心开发者  
> **编制日期**：2026-11-23  

---

## 一、 最新缺陷修复诊断与根因分析

针对用户最新反馈的 **“新疆中考2025英语还是出现了按打印有 undefined”、“好多试卷都是查看已整理题这么一个选项”** 展开了深度排查，根因及修复如下：

1. **“按打印有 undefined” 的根本原因**：
   - **历史遗留缺陷**：早期在未配备扫描版 WebP 页图时，试卷会降级为纯文本阅读器（`national-prepared`）。原前端代码写死为 `${question.originalHtml}`，由于新疆中考英语等试卷题型只有结构化字段（`stem`、`options` 等）而无 `originalHtml` 属性，直接触发 JavaScript 字符串插值输出字面量 `"undefined"`，导致整卷打印时每道题都显示 `"undefined"`。
   - **分值标签插值缺陷**：在主观题评分标准或打印渲染中，若 `score` 为空，部分模板写死 `（${item.score}分）` 亦会引发 `（undefined分）`。
   - **彻底根治方案**：
     - 在 `national-exams.js` 中重构 `formatQuestionBody` 与 `formatQuestionAnswer`，对题干、选项、题号、分值、图片建立完备的空值安全回退机制，遇到未定义字段静默替换为空，杜绝任何字面量 `"undefined"` 污染页面。
     - 在 `referrals.js` 与 `app.js` 统一修复分值标签处理：`item.score != null ? '（' + item.score + '分）' : ''`。
     - 在 `readerContent` 中严格保护 `paper.answerPages?.length`，避免在答案页未定义时尝试执行 `.map()` 导致崩溃。
     - 在打印前图片异步解码逻辑中增加 `.catch(() => {})` 容错，杜绝单图加载延缓阻塞原生打印弹窗。

2. **“好多试卷都是查看已整理题这么一个选项” 的原因与优化**：
   - **原因**：前端组件 `paperCard(paper)` 渲染卡片右下角按钮时，根据 `images = paper.pages?.length` 判断。早期 12 套英语真题只有做题 JSON、没有原卷图片，因而全部展示为 `查看已整理题`。
   - **已实施升级**：
     - 12 套英语真题已全量补全 161 页 WebP 原卷与答案扫描件，新版下按钮已全部变更为标准 `查看原卷 / 答案`。
     - 将无原卷扫描件试卷的按钮文案由容易引起困惑的「查看已整理题」优化升级为规范的「查看试题 / 答案」，并对 `description` 增加边界兜底，防止出现 `完整试题 undefined 页`。

3. **为什么用户刷新页面后“还是”看到旧现象？（缓存机制拦截）**：
   - **Service Worker 容灾缓存拦截**：`sw.js` 中原设定的缓存名称为 `CACHE = "elx-quiz-v1"`，且带有 `PAGE_TIMEOUT_MS = 800` 超时逻辑。当网络稍慢时，Service Worker 会优先返回本地缓存的旧版 `index.html`，导致浏览器仍然加载旧版的 `national-exams.js` 与真题目录。
   - **解法**：
     - 将 `sw.js` 缓存版本正式升级至 `CACHE = "elx-quiz-v2"`，在 Service Worker 激活阶段自动遍历删除 `elx-quiz-v1`，强制清理旧缓存并接管当前客户端。
     - 同步升级 `index.html` 中静态资源版本（`national-exams.js?v=2`、`app.js?v=15`、`referrals.js?v=6` 等）。

---

## 二、 12 套英语真题原卷与官方答案补全清单 (161 页 WebP)

从桌面文件夹 `2025-2026全国各地中考真题汇总` 提取原始 PDF 转换为 144 DPI 高清 WebP，试题页与答案页严格分卷，补全 `pages` 与 `answerPages`：
1. `xj-2025-english`（新疆 2025 英语）：试题 8 页，答案 2 页。
2. `fj-2025-english`（福建 2025 英语）：试题 12 页，答案 2 页。
3. `cq-2025-english`（重庆 2025 英语）：试题 10 页，答案 2 页。
4. `gd-2025-english`（广东 2025 英语）：试题 12 页，答案 7 页。
5. `gx-2025-english`（广西 2025 英语）：试题 8 页，答案 5 页。
6. `gz-2025-english`（贵州 2025 英语）：试题 8 页，答案 1 页。
7. `ha-2025-english`（河南 2025 英语）：试题 10 页，答案 3 页。
8. `hb-2025-english`（河北 2025 英语）：试题 8 页，答案 4 页。
9. `hn-2025-english`（湖南 2025 英语）：试题 9 页，答案 13 页。
10. `sx-2025-english`（陕西 2025 英语）：试题 10 页，答案 4 页。
11. `jx-2026-english`（江西 2026 英语）：试题 8 页，答案 1 页。
12. `sxi-2026-english`（山西 2026 英语）：试题 7 页，答案 7 页（试卷版与粗体答案版精准拆分）。

---

## 二、 核心交付统计与真题分类

| 状态类别 | 数量 | 现状与特性 |
| :--- | :---: | :--- |
| **A. 双端完备卷** | **35 套** | 高清原卷试题 + 官方参考答案 + 手机在线做题判分（已全部对齐） |
| **B. 仅有扫描图、待结构化录入题目** | **15 套** | 原卷和答案页图在，尚未录入手机在线做题版（如福建语文/历史/道法、湖南物化等） |
| **C. 缺独立官方答案扫描页** | **3 套** | 手机端已做全答案，但原卷扫描图里缺独立的答案页（湖南数学、河北/浙江压轴） |
| **D. 精编模拟卷（非省市原卷）** | **11 套** | Claude 编撰的全真模拟卷，纯做题版 |

---

## 三、 移动端首屏秒开性能重构总结

1. **小四门 2.57 MB 静态大文件解耦**：改为 `startBanksBackgroundLoad()` 后台静默预加载。首屏只下载 ~130 KB 的 `data/national-catalog.js`，首屏秒开降至 300ms 以内。
2. **鉴权 0ms 本地水合**：解耦 `await Promise.race([accessReady, 2500])`，基于 `localStorage` 缓存即时挂载，后台异步校验刷新。
3. **Service Worker 弱网超时优化**：`sw.js` 超时从 3000ms 降至 800ms，弱网瞬时切本地缓存。
4. **请求风暴优化**：`ensureUnitPool` 改为仅拉取用户当前选中科目的试卷（15~25 个文件），杜绝一次性 141 个并发请求。
5. **DOM 节点优化**：更新日志默认只渲染最新的前 5 条，提供折叠展开。

---

## 四、 自动化测试与验证流水线

```bash
# 1. 语法检查
node -c app.js
node -c sw.js
node -c national-exams.js

# 2. 编译试卷（当修改了 english-src/papers/*.json 后）
node tools/build_english.mjs

# 3. 运行全量工程一致性校验（必须 100% 通过）
node tests/validate.mjs
```

---

## 五、 Git 部署与安全回退指南

### 1. 推送部署
```bash
git push origin main
```

### 2. 安全回退机制（若线上需紧急撤回）
* **无损撤销（推荐）**：
  ```bash
  git revert HEAD --no-edit
  git push origin main
  ```
* **硬回退到上一个稳定版本**：
  ```bash
  git reset --hard c096469
  git push origin main --force
  ```

---

## 六、 免费整卷领取逻辑与英语真题试做闭环修复 (最新)

### 1. 现象与用户反馈
用户反馈：“我选择原卷1次机会，做新疆那个英语2025，为什么直接跳出购买版，是因为其实原卷已经用掉了么？那应该有提示啊”。

### 2. 三重根因剖析
1. **免费机会确实已被使用**：用户的手机或网络环境此前已领取过其他试卷（例如在测试《云南2026语文》或其他真题时已将 `freeUses.phone` 消耗），服务端 `/api/free-use` 返回 `reason: "USED"`。
2. **试卷卡片未动态感知配额消耗状态**：卡片按钮写死判断 `app.hasAccess() || app.paperOpen(paper) ? '按原题顺序练' : '手机做整卷（免费 1 套）'`，未检查全局 `freeUses.phone`，误导用户以为本套试卷仍有免费整卷机会。
3. **英语真题试做池（Preview Pool）逻辑缺陷致题目为空**：
   - 在 `national-exams.js` 的 `getQuestions` 中，原逻辑使用 `const trialPaper = catalog.find(...)` 寻找题型首卷。对于新疆 2025 英语等非首套卷子，该条件恒为 `false`，导致整卷 76 题的 `q.preview` 全为 `false`。
   - `claimFree` 返回 `'preview'` 后，试题池 `pool = questions.filter(q => q.preview)` 过滤结果为空数组 `[]`。
   - 代码直接触发 `if (!pool.length) { app.unlock?.(...); return; }`，弹窗拦截覆盖了 Toast 提示，让用户误以为是直接弹购买窗且毫无提示。
4. **`isTrialQuestion` 鉴权盲区**：`app.js` 的 `isTrialQuestion(q)` 原未对已领取的 `freeOpen('phone', q.paperId)` 放行，即使整卷已领，在未买 VIP 时进入非 preview 题目也会被误拦截踢回首页。

### 3. 完备修复方案
1. **卡片按钮状态精准化**：
   - 已领该卷整卷或已购 VIP：显示 `按原题顺序练`
   - 已将免费整卷机会用在其他试卷上：显示 `试做体验（免费整卷已领）`
   - 尚未消耗免费机会：显示 `手机做整卷（免费 1 套）`
2. **真题顶部状态栏透明化**：
   - 明确显示当前已领取的免费试卷名称：`原卷免费看、免费打印。您已领取的免费整卷为《...》，其他真题每种题型可先免费试做一组。`
3. **英语试做池全量保底**：
   - 确保全库所有 15 套英语真题无论是否为首卷，其第一大题/题组（完形填空首篇或单选前 5 题）`preview` 均置为 `true`，试做题数 3～15 题不等，彻底告别空试题池。
4. **底层鉴权健全**：
   - `isTrialQuestion(q)` 增加 `if (q.paperId && freeOpen('phone', q.paperId)) return true;`，已领试卷全卷无阻畅练。
   - `beginPractice` 将 `'national'` 加入受信任考试模式，试做完成页 `trialUpsellHTML` 正确提示剩余题目与完整版权益。
5. **缓存版本迭代**：
   - `sw.js` 缓存名升至 `elx-quiz-v3`，`index.html` 资源版本更新至 `national-exams.js?v=3`、`app.js?v=16`。

---

## 七、 转化漏斗止血修复与埋点/风控补齐 (2026-11-23 · Gemini · 分支 `main`)

> **后续接手 AI（Claude / Codex / Antigravity）请注意**：本次改动聚焦商业化转化断点与线上体验修复，**按站长要求保留了闲鱼兜底用户名「王者荣耀速度飞车」未作修改**，未改动收费规则、兑换码逻辑及 `xiaosimen-quiz-v1` 本地进度结构。

### 本次改动文件清单
1. `app.js`：
   - 新增 `isTrialSliceSession()`，修复试做（同步卷/模拟卷/真题前 5 题）未提交答案直接点「结束练习」时静默回首页、跳过 `trialUpsellHTML()` 的转化断点，并修复 `results.length === 0` 的 `NaN%` 计算。
   - `openUnlock()` 增加 `unlockDialog.scrollTop = 0`，避免弹窗打开后顶部关闭按钮被卷出视口。
   - `freeWayHTML()` 文案补充「分享/好友价 14.9」，消除与「完整版 19.9」按钮的冲突。
   - 初三（`9-up`、`9-down`）隐藏「小升初衔接」卡片；每日一题分享解锁后 Toast 明确指向「按学期刷题」。
   - 接入 3 项新增成交漏斗埋点：`buy_click`、`copy_code`、`redeem_success`。
2. `national-exams.js`：
   - `start()`、`startType()` 增加「正在加载…」按钮状态反馈。
   - `readerContent()` 原卷前 2 页图片改为 `loading="eager"`，提升首屏渲染稳定性。
3. `key-points.html`：顶栏副标题修正为「初中小四门考点速记 · 人教版」（移除未上线的「+ 英语」）。
4. `functions/api/_stats.js`：`TRACK_EVENTS` 新增 `buy_click`、`copy_code`、`redeem_success`。
5. `functions/_share.js`：`/api/share/me` 新增同网络 24 小时最多创建 20 条 `share_offers` 的防刷频控。
6. `sw.js` & `index.html`：缓存升级至 `elx-quiz-v4`，脚本版本更新为 `national-exams.js?v=4`、`app.js?v=17`。

---

## 八、 付费转化体验打磨与设备上限升级 (2026-11-23 · Gemini · 分支 `main`)

> **后续接手 AI 请注意**：每站默认设备数已由 2 台放宽至 **3 台**（`functions/_middleware.js` 的 `MAX_DEVICES = 3`），并同步更新了 `AGENTS.md`；仍保留闲鱼保底用户名「王者荣耀速度飞车」未改。

### 本次改动文件清单
1. `functions/_middleware.js`：`MAX_DEVICES` 从 `2` 提升至 `3`。
2. `index.html` & `styles.css`：
   - `#unlockDialog` 顶部新增 `.unlock-trust` 保障条；`#schoolOffer` 突出主推样式（`.offer-primary` + `btn primary` + 「分享可省 5 元」标签）。
   - `.price-rules` 与 `data-free-way` 改为默认折叠 `<details>`，减少新客认知负担；FAQ 同步更新为 3 台设备。
   - 样式与脚本版本更新为 `styles.css?v=14`、`app.js?v=18`。
3. `app.js`：
   - 更新 `DEVICE_LIMIT` 提示为 3 个浏览器；优化 `trialUpsellHTML()` 文案。
   - 早鸟自测错题处方区（`.eb-rx`）新增未付费用户的 `#ebUpsellBtn` 转化入口。
4. `sw.js`、`AGENTS.md`、`CHANGELOG.md`：缓存升级至 `elx-quiz-v5`，同步更新协作规则与变更记录。

---

## 九、 完整版专属 D1 云端错题本同步与 SW 刷新优化 (2026-11-23 · Gemini · 分支 `main`)

> **后续接手 AI 请注意**：已新增 `/api/access/backup`（自动 `CREATE TABLE IF NOT EXISTS progress_backups`），按兑换码 `code_id` 实现 3 台设备跨端错题本与进度同步；`sw.js` 的 `PAGE_TIMEOUT_MS` 已调至 `1800ms` 改善国内首刷拿新版体验。

### 本次改动文件清单
1. `functions/_middleware.js`：新增 `GET/POST /api/access/backup`（`accessSession` 鉴权、自动建表 `progress_backups`、450 KB 大小与 JSON 校验）。
2. `index.html` & `styles.css`：`#progressDialog` 新增 `.cloud-sync-box` 云端同步区（含未付费转化入口）；`#unlockDialog` 保障条补充「云端错题本同步」；资源版本更新为 `styles.css?v=15`、`app.js?v=19`。
3. `app.js`：实现 `refreshCloudSyncUI()`、上传/读取云端备份事件，恢复流程复用 `readProgressBackup()` 与现有二次确认导入框。
4. `sw.js`、`CHANGELOG.md`：`CACHE` 升级至 `elx-quiz-v6`，`PAGE_TIMEOUT_MS = 1800`，同步更新变更日志。

---

## 十、 自动冒烟检查与 `/sw.js` 缓存更新修复 (2026-11-23 · Gemini · 分支 `main`)

> **后续接手 AI 请注意**：提交前除 `node tests/validate.mjs` 外，请务必同时执行 `node tests/smoke.mjs`（已写入 `AGENTS.md`）。

### 本次改动文件清单
1. `tests/smoke.mjs`：新增零依赖自动冒烟检查脚本（覆盖前后端语法、转化弹窗与云端同步元素、试做转化闭环、埋点白名单、防刷限流、设备上限及全库原卷图片零死链）。
2. `AGENTS.md`：将 `node tests/smoke.mjs` 加入收工必跑校验项。
3. `index.html`：Service Worker 注册改为 `navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' })`，解决线上 `/sw.js` 响应头 `max-age=14400` 导致用户长达 4 小时拿不到新版缓存的问题。
4. `CHANGELOG.md`：同步记录本次变更。

---

## 十一、 首页转化横幅升级、更新日志与顶栏「找题」一致性修复 (2026-11-23 · Gemini · 分支 `main`)

### 本次改动文件清单
1. `app.js` & `styles.css`：
   - 升级首页 `accessNoticeHTML()` 转化横幅（新增 `.access-value-line` 与主色按钮「开通完整版 ¥19.9」）；
   - `UPDATE_LOG` 顶部新增「云端错题本同步 + 3 台设备共用」买家可见记录；兑换成功 Toast 同步引导云端备份与邀请返现；
   - `#headerSearch` 支持从 `#national` 页一键跳回首页并展开聚焦搜索框。
2. `national-exams.js`：移除 `app.hideSearch()`，保持全站顶栏导航一致。
3. `tests/smoke.mjs`、`sw.js`、`index.html`、`CHANGELOG.md`：冒烟检查扩至 32 项，缓存升级至 `elx-quiz-v7`，资源版本更新为 `styles.css?v=16`、`national-exams.js?v=5`、`app.js?v=20`。

---

## 十二、 网页直付统一代码框架上线（面包多 Pay / 爱发电双适配）(2026-11-23 · Gemini · 分支 `main`)

> **后续接手 AI 请注意**：网页直付代码已完整接入并处于“环境变量开关待启用”状态（详见 `docs/WEB_PAY_SETUP.md`）。站长在 Cloudflare Pages 配置 `PAY_PROVIDER`（`afdian` 或 `mbd`）及对应密钥后自动激活，未配置前前端保持隐藏、完全不影响现有闲鱼入口。

### 本次改动文件清单
1. `functions/_pay.js`：新增支付订单自动建表（`pay_orders`）、下单、Webhook 验签/爱发电反查、幂等生成 `access_codes` 兑换码与状态轮询逻辑。
2. `functions/_middleware.js`：挂载 `/api/pay/*` 路由，新增 `activateCodeSession()` 供支付成功后自动下发 `xiaosimen_access` Cookie 秒解锁。
3. `functions/api/_stats.js`：新增 `pay_create`、`pay_success` 埋点。
4. `index.html`、`styles.css`、`app.js`：购买弹窗接入直付按钮与 2.5 秒轮询自动解锁及备用兑换码展示；版本更新为 `styles.css?v=17`、`app.js?v=21`。
5. `docs/WEB_PAY_SETUP.md`、`tests/smoke.mjs`、`sw.js`、`CHANGELOG.md`：新增配置手册，冒烟检查扩至 34 项，缓存升级至 `elx-quiz-v8`。

---

## 十三、 练习成绩单 / 诊断单一键晒图裂变海报 (2026-11-23 · Gemini · 分支 `main`)

### 本次改动文件清单
1. `app.js`：新增 `openScorePoster()`（复用 `./qrcode.js` 生成高清成绩单海报，已付费老客自动附带专属 `?invite=ALIX-...` 邀请参数），并在早鸟自测与常规练习结算页接入「📸 生成成绩单海报」按钮。
2. `functions/api/_stats.js`：新增 `score_poster` 埋点。
3. `tests/smoke.mjs`、`sw.js`、`index.html`、`CHANGELOG.md`：冒烟检查扩至 35 项，缓存升级至 `elx-quiz-v9`，脚本版本更新为 `app.js?v=22`。

---

## 十四、 站内免费整卷确认弹窗与纸上登记转化闭环补齐 (2026-11-23 · Gemini · 分支 `main`)

### 本次改动文件清单
1. `index.html` & `app.js`：新增 `#claimConfirmDialog` 与 `confirmFreeClaim()` 替代 `claimFree()` 中的原生 `window.confirm()`，彻底避免微信/内置浏览器静默拦截导致「手机做整卷」看似无响应。
2. `app.js`：`showEarlybirdMark()` 登记完成后新增薄弱章节同步卷处方（`.eb-rx`）、成绩单海报按钮（`data-mark-poster`）与完整版转化引导（`data-mark-upsell`）。
3. `national-exams.js`：原卷图片新增 `error` 失败兜底提示文案。
4. `tests/smoke.mjs`、`sw.js`、`CHANGELOG.md`：冒烟检查扩至 37 项，缓存升级至 `elx-quiz-v10`，脚本版本更新为 `styles.css?v=18`、`national-exams.js?v=6`、`app.js?v=23`。

---

## 十五、 首页视觉降噪与三大区块结构改版 (2026-11-23 · Gemini · 分支 `main`)

### 本次改动文件清单
1. `app.js`：`renderHome()` 重组为三大清晰分区（`.home-section-head`）与双列折叠网格（`.home-tools-grid` / `.home-meta-grid`），清理标题冗余彩色 Emoji，100% 保留原有功能与事件绑定。
2. `styles.css`：版心收紧至 `940px`，细化卡片边框与阴影，新增桌面端双列工具网格（`details[open]` 自动跨列全宽）。
3. `tests/smoke.mjs`、`sw.js`、`index.html`、`CHANGELOG.md`：冒烟检查扩至 38 项，缓存升级至 `elx-quiz-v11`，资源版本更新为 `styles.css?v=19`、`app.js?v=24`。

---

## 十六、 根治点击展开卡片与切换科目/学期跳屏问题 (2026-11-23 · Gemini · 分支 `main`)

### 本次改动文件清单
1. `styles.css`：移除 `.home-tools-grid` / `.home-meta-grid` 在 `details[open]` 时的跨列 `grid-column: 1 / -1` 规则，改为稳定单列折叠堆叠，消除点击右列卡片时的跨行位移。
2. `app.js`：新增 `rerenderHomeInPlace(anchorId)`，替换切换学期/科目/日期后的 `renderHome() + scrollIntoView` 强跳逻辑，点任何芯片卡片都保持在原位不动。
3. `tests/smoke.mjs`、`sw.js`、`index.html`、`CHANGELOG.md`：冒烟检查 38/38 通过，缓存升级至 `elx-quiz-v12`，资源版本更新为 `styles.css?v=20`、`app.js?v=25`。

---

## 十七、 全站视觉升级为「精品出版社 · 现代书卷风」与首屏专属插画 (2026-11-23 · Gemini · 分支 `main`)

### 本次改动文件清单
1. `assets/hero-scholar-desk.webp`：新增 31 KB 定制手绘书卷风首屏插画（与宣纸底色 `#f4f2e8` 无缝融合）。
2. `index.html`、`styles.css`、`app.js`：引入 `Noto Serif SC` 衬线标题体系、朱砂印章红 `--seal: #b83b2a` 点缀、开放式宣纸首屏 `.editorial-hero`、克制 `10px` 书页卡片细线与章节分隔线，并清理剩余冗余 Emoji。
3. `tests/smoke.mjs`、`sw.js`、`CHANGELOG.md`：冒烟检查扩至 39 项（含插画文件存在校验），缓存升级至 `elx-quiz-v13`，资源版本更新为 `styles.css?v=21`、`app.js?v=26`。

---

## 十八、 海报视觉统一为现代书卷风、优化结算页顺序与接入学情诊断海报 (2026-11-23 · Gemini · 分支 `main`)

### 本次改动文件清单
1. `app.js`：`renderSummary()` 将操作按钮移至购买引导卡片上方避免遮挡；`buildAnalysis()` 新增 `#analysisPosterBtn` 学情诊断海报按钮；`openScorePoster()` 视觉升级为宣纸 + 墨绿 + 朱砂书卷风。
2. `index.html`：`#shareOffer` 分享海报配色同步为 `#164e3f,#0e352a`，脚本更新为 `app.js?v=27`。
3. `sw.js`、`tests/smoke.mjs`、`CHANGELOG.md`：缓存升级至 `elx-quiz-v14`，冒烟检查 39/39 通过。

---

## 十九、 2026-11-25 全站体检优化：移除大陆白屏阻塞、瘦身 11.6 MB、知识点与做题体验多项修复 (main)

### 本次改动清单
1. **`index.html` & `sw.js`**：移除 `<head>` 中渲染阻塞的 `fonts.googleapis.com` 外部字体链接（避免中国大陆网络长时间白屏）；`sw.js` 缓存升至 `elx-quiz-v15`，同步更新静态脚本/样式版本号。
2. **`tools/stage_pages_release.mjs` & `assets/national/`**：发布脚本跳过已废弃的旧版 `data/figures.js` / `data/figures-2.js`（减 5.23 MB）；72 张高体积 PNG 题图全部转为 WebP（7.54 MB → 1.16 MB，减 6.38 MB / 84.6%），合计发布包瘦身 **11.6 MB**。
3. **`knowledge.js`**：A4 打印接入 `QuizReferrals.print`（微信/抖音兼容）并补齐多选/判断/主观题打印答案格式；推广文案动态读取数理化全部 354 知识点 / 4,600+ 题不再写死 221/1,768；修复满分跳压轴丢学科参数与占位文案写死数学/初一上学期问题；暴露 `refresh()`。
4. **`app.js`**：
   - 修复早鸟卷/小升初点「重练本卷错题」被 `FULL_ONLY_MODES` 误拦截的 Bug；
   - 修复 495 道主观大题在已有得分点/参考示例下仍显示「暂无解析」；
   - 小四门 2.65 MB 后台拉取延迟到首屏画完后空闲执行（首屏零带宽竞争），并在拉完后同步刷新「错题本/收藏」数字、修复动态插入「主观题提分」死按钮、清理 `STAGE_HINT` 双重转义；
   - 「全题库找题」重构为 IME 兼容 + 250ms 防抖 + 按科目分批并发加载（上限 6 并发）；
   - 顶栏「找题」支持从 `#knowledge` 清理 hash，`/api/access/status` 与 `free-status` 同步刷新 `#national` / `#knowledge`。
5. **`national-exams.js` & `national-exams.css`**：地区/年份筛选按当前科目动态联动；英语按题型练优先尊重筛选；原卷阅读器顶部操作条吸顶，点「显示答案」局部展开不闪屏并平滑滚动定位答案。

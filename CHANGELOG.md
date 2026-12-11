# 技术变更记录

## 2026-12-11 · Codex · 「从零自学」首章样张与课程清单 V2

- 免费学生讲练和家长答案分开，家长版增加估读判分、补看路线与三天试学记录。保留旧样张链接。
- 从零自学页面按课程清单加载，显示课节权限、时长及对应讲练。Pages 构建纳入清单并按内容更新缓存版本。
- 使用清单校验、全库校验及冒烟测试覆盖访客样张和付费权限。发布分支为 `codex/p0-x4m`，推送目标为 `main`。

## 2026-12-11 · Codex · 「从零自学」八上物理机械运动

- 新增期末冲刺自学入口、十条章内短课及可打印的讲练、章末复测和独立答案。
- R2 素材沿用站内分段播放与开通会话。第 01–02 课及第一课样张开放试学，后续课程与整章资料凭有效会话访问。
- 验证题库校验、冒烟测试、Pages 打包、媒体分段读取与访客权限。发布分支为 `codex/p0-x4m`，推送目标为 `main`。

## 2026-12-11 · Codex · 八上期末冲刺样题修订与 L2 复练

- 修正八上数学 L2 第 1 题的点序条件、证明和 A4 黑白配图，兼顾历史题号。明确八上英语 L2 第 1 题的改错目标。
- 八上数学和物理 L2 各附 3 道同类复练，题目与参考答案分开排版。复练保留原卷的九道计分题及 135 分总分。首页访客按钮提前说明试印范围。
- 使用题库校验、冒烟测试和 Pages 打包验证。发布分支为 `codex/p0-x4m`，推送目标为 `main`。

## 2026-12-10 · Codex · 首页慢网加载优化

- 提供无需题库脚本即可打开的首屏直达链接。首页先显示入口，真题目录随后加载；数理化知识点、小四门及每日一题按需下载。
- 真题目录超时或内容类型异常时改用新请求重试。Service Worker 不再把 HTML 错误页当作 JS 或 CSS 缓存。
- 对照验证慢网首屏、目录异常后的恢复，以及小四门、数理化入口与现有购兑流程。

## 2026-12-10 · Codex · 政史地生 30 套期末冲刺卷

- 新增 300 题与 4 张 A4 配图。下线 10 套旧单层卷的公开入口，保留历史题号与归档读取。首页按册次提供全部 66 套 L1／L2／L3 冲刺卷。
- L3 解析增加题眼与避坑折叠自检，八上物理旗舰入口复用每卷 1 道免费样题的访问流程。理科 R2 视频路径保持原值。
- 导入时补全填空答案结构，核对图文和分项分值，修正食物网答案中的数量矛盾与八上地势剖面界山表述。历史第 7 集的完整视频沿用现有开通会话校验，保留已上架的三分钟试看。

## 2026-12-10 · Codex · 中考原卷免费打印额度

- 中考原卷的 A4 打印按钮使用现有家庭整卷打印额度。领取后可重印同一套，打印其他卷时提示开通。原卷与答案可免费查看。

## 2026-12-10 · Codex · 期末冲刺样题与历史三分钟试看（`codex/p0-x4m` → `main`）

- 期末冲刺每卷免费试做或打印 1 道样题，附参考答案和解析；有效开通会话可读整卷、答案页、理科 L3 视频与讲解稿。免费整卷名额继续用于原有符合条件的其他练习卷。
- 六集历史演播室改用独立三分钟 R2 试看文件。试看结束可重播或打开开通方案，完整版凭现有会话播放。完整版媒体与旧冲刺卷资源禁止公用缓存。
- 验证免费样题、整卷与视频访问、试看片段时长以及站内开通入口。

## 2026-12-09 · Codex · 首页历史演播室直达（`codex/p0-x4m` → `main`）

- 历史考点演播室放在三项 A4 资料入口之后。期末冲刺提到导航上方，手机端打印小贴士紧随其后。完整首页和轻首页复用该顺序。
- 验证移动端与桌面布局、演播室直达和冲刺难度切换，并运行题库校验和冒烟测试。

## 2026-12-09 · Codex · 七至九上语英 18 套期末微卷（`codex/p0-x4m` → `main`）

- 新增语文、英语 L1／L2／L3 各 6 套，共 180 题。首页三个难度入口覆盖语英和数理化，L3 视频标识只出现在有讲解的理科卷。
- 12 套重复旧卷移出公开目录，保留原数据供历史错题和收藏读取。已有旧版 L1 免费资格的家庭可打开对应扩容 L1；其余 10 套原基础卷继续在列表展示。
- 统一题源分值、选择题和填空题结构，补齐七上语文圈注和七上英语 65 词范文标注。目录版本为 20261209b，继续使用 Pages 内容指纹路径。验证覆盖 18 套新卷、A4 阅读材料、旧记录兼容和视频标识。

## 2026-12-09 · Codex · 六门期末微卷扩充与 R2 视频

- 七上数学、八上数物、九上数物化共 18 套 L1／L2／L3 微卷、216 题。L1 每卷 18 题 90 分，L2 和 L3 各 9 题 135 分。原 L1 全科热点卷继续在列表提供，旧 L2 的做题记录和免费使用资格沿用。
- 8 张题图随题目和 A4 试卷展示，L3 提供 54 条站内视频与可折叠、可打印的文字讲解。复用 18 条已上架的 R2 视频，新增 36 条。
- 对齐包内题目分值和参考答案格式。修正八上物理两处讲解稿、九上物理一处电源电压笔误和九上化学一处方程推导，补明七上数学折返变速题分段条件。

## 2026-12-09 · Codex · 突出 L3 视频讲解（`codex/p0-x4m` → `main`）

- 首页 L3 超难变式按钮与试卷列表的 6 套 L3 卷都显示「内含讲解视频」红色标签。验收覆盖手机视口、默认 L1 状态、L3 选中态和试卷列表。

## 2026-12-09 · Codex · L2／L3 期末微卷与 18 条视频解析（`codex/p0-x4m` → `main`）

- 上架 L2 经典压轴与 L3 超难变式各 6 套、共 36 道大题，原 L1 全科卷 22 套继续使用。首页按册次和难度切换，列表标明 L3 含视频。
- 18 条 MP4 存在现有 `x4m-media` R2 桶的 `videos/l3/` 下，站内通过 `/api/media/` 读取。解析页按需展开原生播放器，保留可折叠、可打印的讲解稿。
- 校验三层级目录、题号、分值和视频映射，并检查 R2 分段读取、打印答案与浏览器播放。

## 2026-12-09 · Codex · 中考 ¥19.9 体验改为 7 天（`codex/p0-x4m` → `main`）

- 中考站新建的 ¥19.9 直付订单按 7 天发码、从首次开通起算，保留 2 台设备和 ¥80 原码升级。改版前的订单、已发码与原先使用的爱发电主页 ¥19.9 方案保留原期限。
- 站内停用原 30 天闲鱼商品的链接和口令。站外商品由各渠道独立管理。考证站继续沿用原方案。
- 验证包括 `node tests/validate.mjs`、`node tests/smoke.mjs`、`node tests/purchase-entry.mjs` 和 `node tests/pay.mjs`，覆盖新旧订单、领码、二次兑换和补差价。

## 2026-12-09 · Codex · 七上至九上新增 13 套期末热点母题卷（`codex/p0-x4m` → `main`）

- 新增道法、历史、地理、生物、物理与化学期末卷 13 套、135 题，上学期 V2 冲刺卷合计 22 套。首页按册次原地切换，七上 7 科、八上 8 科、九上 7 科，保留五星徽章。
- 全国真题打印列表为全部 22 套冲刺卷显示「★ 期末热点母题」。复用已有 A4 预览、试印额度与独立答案页。
- 核查题量、分值和册次组合，适配逐空答案，校正资料中少量生物、地理、化学和历史的绝对化表述。验证包括数据校验、冒烟测试、Pages 打包和浏览器逐科点测。

## 2026-12-09 · Codex · 期末热点母题入口高亮（`codex/p0-x4m` → `main`）

- 首页冲刺卡使用朱砂红左边线、细金边与暖纸底，突出练习时长及答案另页。原卷打印列表在原卷前集中展示 9 套 V2 期末卷，分科时显示相应的 3 套，继续走现有 A4 预览与试印流程。
- 核对七上语文第 1、3、6 题与英语第 14 题的勘误，增加内容回归校验。更新首页静态资源版本，运行数据、冒烟、Pages 打包与浏览器检查。

## 2026-12-09 · Codex · 八上、九上数语英期末 A4 冲刺包（`codex/p0-x4m` → `main`）

- 上架八上、九上各 3 套 V2 冲刺卷，共 76 题及 18 张必背卡。首页沿用一张期末精练卡，原地切换七上、八上、九上。精练卷沿用既有 A4 答案分页与试印额度。
- 校正七上语文第 1、3、6 题的题干和成语标记、七上英语第 14 题的范文词数。适配新卷逐空答案并同步校正八上英语易歧义表述。
- Pages 打包为冲刺卷正文生成带内容指纹的文件路径。验证使用 `node tests/validate.mjs`、`node tests/smoke.mjs`、Pages 打包与浏览器打印预览。

## 2026-12-09 · Codex · 七上数语英期末 A4 冲刺包（`codex/p0-x4m` → `main`）

- 上架数学 14 题／100 分、英语 14 题／80 分、语文 10 题／60 分。家长可从首页「真题打印」直接按科打开，沿用现有整卷打印额度与答案分页。
- 两组共享阅读材料在试题页各印一次。新增 9 条七上考前必背卡，数学新增分科入口，全库速记增至 519 条，必背增至 252 条。
- 复核试卷分值、题数、填空题和数据字段。验收命令为 `node tests/validate.mjs`、`node tests/smoke.mjs`，另检查 A4 预览和 Pages 打包。
- 修复正式站边缘缓存可能混用新首页与旧试卷目录的问题。Pages 上的目录和加载脚本使用含版本号的文件名。

## 2026-12-08 · Codex · 家长 A4 打印优先首页（`codex/p0-x4m` → `main`）

- 默认进入真题打印。首屏集中呈现全国真题与同步卷、全科默写纸、数理化补缺卷三类入口。小四门与语英工坊保留在各自标签中。
- 首页、原卷阅读、整卷预览、默写纸和补缺卷共用手机打印提示，提供本站网址复制入口。底部说明明确区分免费原卷和完整版打印权益，月卡仍为 ¥19.9。
- 本地验证包括 `node tests/validate.mjs`、`node tests/smoke.mjs`、购买与支付回归、手机与桌面浏览器以及 Pages 打包。

## 2026-12-08 · Codex · 2026 时政与历史补缺、期末速记急救单（`codex/p0-x4m` → `main`）

- 道法题库新增 12 道时政单选。主观题增加道法 4 道、历史 2 道材料题，题干和采分点沿用原练习界面。「每日一题」区域提供两个专题入口，原每日轮换保留。
- 考点速记新增「期末／中考防踩坑急救单」，收录数学 12 条、物理 10 条、化学 8 条和道法 6 条，支持按科目展开和 A4 打印。
- 合入时校对了时政出处、航展展示措辞、西域都护府表述与部分过于绝对的理科口诀。验证使用 `node tests/validate.mjs`、`node tests/smoke.mjs`、购买与支付回归、Pages 打包和浏览器交互。

## 2026-12-08 · Codex · 极简二选一收银台（`codex/p0-x4m` → `main`）

- **改动**　买家直接在 ¥99.9 永久版和 ¥19.9 月卡之间选择。月卡用户可在弹窗顶部用原码补 ¥80 升级。好评截图紧贴永久版，底部保留订单找回、兑换码、买前三问与一个闲鱼折叠栏。
- **原因**　减少下单前的比较。撤下拼团、分享价和双题库套餐展示入口，首页与各专题的永久版价格统一为「¥99.9 一次买断」。
- **验证**　`node tests/validate.mjs`、`node tests/smoke.mjs`、`node tests/purchase-entry.mjs`、`node --no-warnings tests/pay.mjs`、Pages 发布包及浏览器测试。

## 2026-12-08 · Codex · 购买弹窗 P0（`codex/p0-x4m` → `main`）

- **改动**　永久版首屏直付，紧接爱发电说明、闲鱼好评截图和考证成绩单入口。30 天体验月卡排在其次。闲鱼渠道集中在一栏，三条买前问答和一行优惠折叠收在表单下方。
- **原因**　减少进入购买后的选项和重复提示。演播室、自测交卷、错题本和云端同步入口展示当前课名、卷名或已记错题数。弹窗展开区块时保持边框与背景页位置稳定。
- **验证**　`node tests/validate.mjs`、`node tests/smoke.mjs`、`node tests/purchase-entry.mjs`、`node --no-warnings tests/pay.mjs` 和 Pages 白名单打包。用 Chromium 手机、桌面尺寸检查首屏、折叠定位、好评放大、兑换入口、专题返回和场景标题。

## 2026-12-08 · Codex · 打通试用到购买，精简手机购买窗口（codex/purchase-funnel-20261208）
- 必背默写、语英工坊及小四门试用页的付费提示可一步打开购买窗口。购买和付款成功界面可以回到来源专题。返回地址限定为本站学习页面。
- 购买窗口优先展示永久版与月卡。已有码、爱发电订单领码可直接打开。闲鱼渠道、好评、分享团购、套餐仍可使用。同步旧权益数量，手机学期全部露出。
- 首页提供随年级切换的免费考点入口。短视频专题链接可直接使用既有册次、学科和专题筛选，同时以 `from` 记录同一来源的访问、默写预览与购买窗口打开。
- 本地专项校验、全库校验、冒烟、支付单测及 Pages 打包通过。手机浏览器测试使用本地发布包与模拟购买配置，未创建真实订单。

## 2026-12-07 · Codex · 八上资料整合为150张新增必背卡及8项既有卡勘误（codex/school-must-20261207）
- **内容**：按站长选择的“必背卡＋自测＋挖空默写”模式，审核15份材料（14份不同内容；生态系统提纲重复一份），并合并空白/答案配套。新增语文80、历史35、生物16、地理9、物理7、英语3，共150张卡；复用既有覆盖卡并标星，全科速记360→510条，必背243条。本批覆盖目标全部为八上，避免复用七下/九下通用卡导致八上筛选漏项。
- **数据与追溯**：`supplement-src/must-20261207.json` 为独立审核源，`tools/build_school_must.mjs` 生成独立运行时补充层及SHA-256清单；逐页记录119页扫描手册、逐课记录两份21课历史DOCX的覆盖去向。原文档、图片、OCR和私人目录不入仓库，前台仅有脱敏标题及资料位置，不伪装为公开真题。
- **勘误**：按试卷题意修正诗句默写15/16配对；原稿井冈山会师月份按官方党史核正；独立覆盖8张旧卡的字形、词义口径、敬谦辞与历史时间等字段，原六科速记文件、四科刷题/主观数据和25个受保护文件字节保持不变。原稿填空未给完整答案的历史内容以原文、既有卡与教材基础知识补齐，审核说明保留在清单中。
- **接入**：速记页增加物理学科，复用筛选、深链、自测、遮罩和打印；支持较长英语短语遮罩与多行范文；来源支持`provided`脱敏标题；首页、分享文案及语英入口现时计数对齐，首页更新日志新增本次内容，历史日志保留。
- **验证**：原件SHA校验、生成器`--check`、`tests/school-must.mjs`、`tests/validate.mjs`和`tests/smoke.mjs`（60项）通过；390×844手机端六科必背深链、筛选、遮罩、逐项/全部揭晓、A4挖空打印与家长答案页通过，无横向溢出及页面脚本错误，既有刷题进度测试记录保持不变。发布白名单打包与最终复核见本批交接记录；按`AGENTS.md`未推送main。

## 2026-12-06 · Antigravity · 升级分享立省页面、防微信拦截手账推荐图与 50 秒快节奏演示视频（main）
- **改动**：
  - `share-offer.js`（双站共用）：重设计去广告感「真实家长求助/推荐手账卡」海报；默认无二维码防微信拦截，改用醒目极简短网址（`x4m.cc.cd/?s=XXXX`）＋2 步浏览器打开指引（另保留可选二维码复选框供系统相机/QQ/小红书扫）；面板新增王牌亮点预览与一键只复制短网址按钮。
  - `index.html`：重写 `data-share-offer` 真实家长求助文案与四大王牌卖点（全国中考真题高清 A4 免费打印＋英语真题倍速听力、数理化 395 核心点＋59 大压轴模型秒搜、小四门《考点演播室》双主持视频＋57 关闯关、语英提分工坊 186 关＋360 条「⭐ 考前必背」默写纸）与作者自家孩子亲用期中提分背书；同步更新 `zhongkao-demo.mp4?v=6`（56 秒 1.18× 快节奏女声配音＋蓝图动画）。
  - `CLAUDE.md` 新增「重大上新同步清单」，提醒后续上新同步维护分享卖点与演示视频。
- **原因**：旧分享页与海报偏硬广且未展示全国真题打印/听力与最新 360 条考前必背等王牌功能，微信直接扫二维码易被拦截。
- **验证**：`node tests/validate.mjs`、`node tests/smoke.mjs`、`node --no-warnings tests/pay.mjs` 全部通过。

## 2026-12-06 · Claude Code · 答题体验升级：结果配色/排除法/各科答题工具箱/划重点/滑动换题/返回手势（feat/answer-ux → main）
- **改动**：
  - `app.js` `renderChoice`：选项包 `.opt-row` + 「✕」排除按钮；判题后加 hit/wrong/missed 类和“✓ 选对 / ✗ 选错 / 漏选 · 正确答案”文字标签，结果区加“你的答案 / 正确答案 / 漏选错选”对比。
  - 新文件 `answer-tools.js` / `answer-tools.css`（已加入 `tools/stage_pages_release.mjs` 发布白名单）：按科目给工具——计算器（点题干数字或数字小卡带入、每次 = 记入本题纸带并可点回、%/Ans/π/三角函数按度）、化学式量（支持括号与结晶水）、物理常量与单位换算、地理比例尺与时区、生物遗传图解、历史年代尺（无公元 0 年）、草稿纸、在题上画、朗读；题干划重点（按句标黄，key `x4m-stem-marks-v1`）。
  - 返回手势：练习页 `history.pushState({x4mPractice:true})`，popstate 依次关弹窗 → 关工具箱 → 返回上一级，系统左缘返回不再直接退出页面。
  - 手机左右滑动换题（避开屏幕边缘 28px、表格、原卷阅读、划重点模式、在题上画）；电脑 ←/→ 换题、J 开关工具箱、Esc 关闭。
- **原因**：答错时看不出哪个是正确答案；参照考证题库同日改动，让中考各科答题不需要纸笔；手机左缘手势在刷题页会退出软件。
- **验证**：`node tests/validate.mjs`、`node tests/smoke.mjs` 全过；本地预览逐项点过化学/生物/地理/历史/物理/英语/数学工具页、式量 CuSO4·5H2O=250、遗传图解 3:1、草稿纸与在题上画、滑动与边缘排除、两次返回（先关工具箱再回首页），375×812 手机视口截图确认底部抽屉不遮题。

## 2026-12-06 · Antigravity · 第三/四批上线：2025 福建全 9 科集齐与名省生地真题 +12 套、2025 福建英语真题听力音频、七上史地生「⭐ 考前必背」25 条（全科速记 360 条）（main）
- **第三批（真题库 +12 套 118 页 WebP + 听力音频，`tools/import_batch3.py`、`data/national-catalog.js`、`assets/national/*`、`assets/audio/fj-2025-english.mp3`、`national-exams.{js,css}`）**：
  - 补齐 2025 福建语文、数学、物理、化学、历史、道法 6 科官方卷与评分标准（全部共页精准裁切），正式集齐 **2025 福建全 9 科**；
  - 扩容 2025 上海/云南/河北/陕西地理与广东/云南生物共 6 套（全库地理 7→11 套、生物 6→8 套）；
  - 转码上架 2025 福建中考英语听力 MP3（48kbps 单声道，5.15 MB），接入 `national-exams.js` 原卷页顶部「🎧 本卷真题听力音频」播放器（支持 0.85×/1.0×/1.2× 倍速、`v.x4m.cc.cd` 音视频分流、打印自动隐藏）。
- **第四批（七上校内复习资料彻底脱敏整合 + `must: true`「⭐ 考前必背」，`data/key-points-{lishi,dili,shengwu}.js`、`index.html`、`app.js`、`key-points.{html,js}`）**：
  - 新增七年级上册 **历史 10 条（第 1–20 课全 4 单元）+ 地理 7 条（第 1–3 章）+ 生物 8 条（第 1–2 单元）= 25 条 `must: true`「⭐ 考前必背」** 考点卡（全科速记 335→360 条），全部规范双引号挖空＋秒记口诀、零学校/校本名称泄露，自动汇入速记页顶部「🔥 考前必背直达条」。
- **验证**：`node tests/validate.mjs`、`node tests/smoke.mjs`（含地理/生物脱敏扫描、2025 福建 9 科与听力音频断言）、`node --no-warnings tests/pay.mjs`、`node tools/stage_pages_release.mjs .deploy-preview` 全部通过。

## 2026-12-06 · Antigravity · 全国中考真题库重磅扩容 +28 套（补齐地理/生物与 2026 天津/山西/苏州/云南）＋ 全年级开放显眼免费打印入口（feat/national-exams-geo-bio → main）
- **新增 28 套高清可打印真题卷（258 页 WebP，48.25 MB，`tools/import_geo_bio_and_2026.py`、`data/national-catalog.js`、`assets/national/*`）**：
  - **第一批（地理 +6 套 / 生物 +6 套，打破生物零蛋、精准覆盖初二会考）**：2026 山西地理/生物（空白卷+带答案），2025 福建地理/生物（共页精准裁切）、湖南统考地理/生物、江西统考地理/生物、苏州地理、成都地理/生物、重庆生物（跳过原 PDF 重复扫描 p5）；全库地理 1→7 套、生物 0→6 套。
  - **第二批（2026 最新真题补齐 +16 套）**：2026 天津官方全 7 科（语数英物化道历）、2026 山西全 6 科补齐（语数历道化理，文综/理综共页精准裁切，至此山西 2026 全 9 科集齐）、2026 苏州英语（官方无水印，至此苏州 2026 全 7 科集齐）、2026 云南物理与化学高清原卷。
- **取消“初三才可见”门禁，扶正「全国真题卷 · 免费 A4 打印」王牌入口 (`app.js`, `national-exams.js`, `styles.css`, `national-exams.css`)**：
  - 首屏 Hero 新增主按钮「🖨️ 全国中考真题卷 · 免费 A4 打印」；「📝 同步真题」Tab 置顶新增「🏆 全国中考真题汇编（全 9 科）」高亮大卡（带 9 科实时套数快捷胶囊）；默认首屏「🎬 小四门」新增政史地生真题卷直达按钮；
  - `subjectSectionsHTML()` 移除 `if (!isNinth())` 折叠隐藏，改为全年级可见并由 5 科扩展为全 9 科；
  - `national-exams.js` 支持 `subject: 'all'` 全部科目聚合视图与每科套数角标，默认以「🖨️ 按原卷看 / 打印」为主视图，纯原卷科目自动展示可打印卡片不再触发空状态拦截，并清理旧 `19.9` 价格文案残留。
- **验证**：`node tests/validate.mjs`、`node tests/smoke.mjs`、`node --no-warnings tests/pay.mjs`、`node tools/stage_pages_release.mjs .deploy-preview` 全部通过，抽检全部共页裁切 WebP 零答案泄露。

## 2026-12-03 · Claude Code · 直付补“爱发电订单号自助领码”＋付款页需手机号验证的提示（main）
- **改动**：
  - `functions/_pay.js`（两站逐字节一致）新增 `POST /api/pay/claim`：买家输入爱发电订单号 → 服务端用 query-order 反查已付 → ① 本站发起的订单（带 custom_order_id）直接补发/返回原码，换了浏览器也能领；② 直接在爱发电主页下单（没有 custom_order_id）的，按实付金额匹配本站普通档位（月卡/永久/套餐）发码，分享价和补差价金额不自助发、提示私信；③ 另一个站的订单提示去对应站领取。同一爱发电单号永远只对应一个码（沿用 provider_order_id 唯一索引）；同一 IP 每小时最多失败 10 次（表 `pay_claim_failures`，代码里自动建表）。
  - 前端：购买区直付按钮上方加一行说明“直接付会跳到爱发电收银台，第一次需手机号收验证码登录一次（约 10 秒），付完回到本页自动解锁”，旁边放「已付款没解锁？用订单号领取」入口；“支付确认中”弹窗底部也加了同样的入口。付款成功的处理抽成 `showPayPaid`，轮询到账和订单号领码共用。
- **原因**：爱发电强制买家用手机号登录、不能跳过，先说清楚以减少流失；买家换浏览器付款或直接在爱发电主页下单时原先领不到码，只能私信。
- **验证**：考证站 `npm test` 全过（`tests/pay.mjs` 新增主页直接下单、重复领取不重复发码、月卡金额、分享价拒绝、换浏览器领取、跨站提示、伪造单号、限流 8 项断言）；中考站 `validate`/`smoke`/`pay` 全过；本地 375×812 手机视口用桩接口点过两站提示文案、领码弹窗（错误单号提示 + 成功解锁显示兑换码）。

## 2026-12-03 · Antigravity · 接入双站统一爱发电网页直付与月卡在线补差价升永久（feat/afdian-pay → main）
- **改动**：
  - 重构 `functions/_pay.js` 与考证题库逐字节一致，接入 `functions/_middleware.js`（补齐 `getCurrentSession` 与月卡激活自动写入 `expires_at`）：支持中考 30 天月卡（¥19.9，2 台设备）、永久原价（¥99.9）、永久分享价（¥79.9，服务端校验 6 位分享验证码）、双题库套餐（¥139.8）及月卡在线补差价原码升永久（原价补 ¥80 / 分享价补 ¥60，有效期内或已过期均可，同一码仅升一次）；彻底删除旧 `xiaosimen_friend` 档位及对应前端入口。
  - 统一作为双站 Webhook 总入口 `https://x4m.cc.cd/api/pay/webhook`，按 `pay_orders.site` 跨站发码（考证站订单亦可在此自动发码）；`provider_order_id` 唯一约束 + `pending -> fulfilling` 原子抢占保证幂等；实付不足标 `amount_mismatch` 不发码；下单种 `HttpOnly` Cookie `elx_pay_owner` 防冒用，`status` 在 `pending` 超 15 秒时自动 `query-order` 兜底防漏单。
  - 前端（`index.html`、`app.js`、`styles.css`、`share-offer.js`）：未配环境变量自动隐藏直付按钮，保留闲鱼/兑换码/3 人拼团私信原入口；下单存 `localStorage` 并用 `location.href` 跳转适配手机端，返回任何页面自动弹出“支付确认中”小窗轮询（前 2 分钟每 3 秒、后每 10 秒、最多 10 分钟，含“我已付款，立即刷新”与超时引导），成功后自动解锁并展示兑换码与设备数提示。
  - 更新 `docs/WEB_PAY_SETUP.md`，新增 `tests/pay.mjs` 并在 `tests/smoke.mjs` 增加防 `xiaosimen_friend` 回归校验。
- **原因**：统一双站爱发电直付与在线补差价原码升永久流程，完善防漏单、防重发、防冒用与手机端回跳体验。
- **验证**：`node tests/validate.mjs`、`node tests/smoke.mjs`（54/54 通过）、`node --no-warnings tests/pay.mjs` 全部通过；本地 `wrangler pages dev` 390×844 手机视口验证无环境变量隐藏、假值环境变量正常展示且 0 JS 报错。

## 2026-12-02 · Antigravity · 接入 EdgeOne 准备：全量切用 `clientIp` 与音视频分流 `v.x4m.cc.cd`（main）
- **改动**：
  - `functions/_middleware.js`：`networkHash`（免费整卷按网络限次）、`redeem`（兑换码失败限流）与 `activateCodeSession`（直付发码）三处 IP 读取全部改为 `clientIp(request, env)`（`functions/` 下除 `_client-ip.js` 外已无直接读取 `CF-Connecting-IP`）。
  - `app.js`、`lab-x4m.js`、`lab-yy.js`：新增 `resolveMediaUrl`，当页面域名为 `x4m.cc.cd` 或 `eo.x4m.cc.cd` 时，将 `/api/media/...` 演播室视频及 `.mp4/.webm/.mp3/.m4a` 站内相对音视频地址统一改写为 `https://v.x4m.cc.cd/...`（Cloudflare 直出，不经过 EdgeOne）；其余域名保持相对路径。
  - `tests/smoke.mjs`：新增 `clientIp` 在免费整卷 `networkHash` 与兑换码限流中生效（暗号正确取 `EO-Connecting-IP`，错误回退 `CF-Connecting-IP`）的冒烟单测。
- **原因**：为中考题库 `x4m.cc.cd` 切换至腾讯云 EdgeOne 免费版做好真实 IP 识别与音视频分流准备。
- **验证**：`node tests/validate.mjs` 与 `node tests/smoke.mjs` 全部通过。

## 2026-12-02 · Antigravity · 兼容逗号分隔 Cookie 头解析（main）
- **改动**：`functions/_middleware.js` 的 `readCookie` 从 `.split(";")` 改为 `.split(/[;,]/)`。
- **原因**：同步考证站修复，兼容 EdgeOne 等反代回源时可能用逗号拼接 HTTP/2 多条 `Cookie` 头的情况。
- **验证**：`node tests/validate.mjs` 与 `node tests/smoke.mjs`（50 项冒烟）全部通过。

## 2026-12-02 · Antigravity · 同步考证站真实访客 IP 识别模块与 `_share.js`（main）
- **改动**：同步新增 `functions/_client-ip.js` 并更新 `functions/_share.js` 改用 `clientIp(request, env)`（未配置 `EO_ORIGIN_SECRET` 时自动回退 `CF-Connecting-IP`，行为与之前完全一致）。
- **原因**：保持考证题库与中考题库 `functions/_share.js` 完全一致，为后续 EdgeOne 接入做好兼容准备。
- **验证**：`node tests/validate.mjs` 与 `node tests/smoke.mjs`（50 项冒烟）全部通过。

## 2026-12-01 · Antigravity · 上线「⭐ 考前必背」1 秒直达机制 ＋ 新增八上历史逐课考前必背 22 条（全科速记 335 条）（main）
- **「⭐ 考前必背」高优快车道 (`key-points.{html,css,js}`, `lab-yy.{html,js}`, `data/key-points-yuwen.js`, `data/yy-lab-data.js`)**：
  - 数据层引入轻量标记 `must: true`（对外展示为 `⭐ 考前必背`，零校本/学校标识）；已为八上语文 30 条核心考点与《语英提分工坊》20 关必考新关 + 第 6 期听写音频打标；
  - `key-points.html` 顶部新增自动聚合的「🔥 考前必背直达条」（`#pointMustBar`，后续新增任何年级/学科 `must: true` 自动生成快捷胶囊）＋「⭐ 只看考前必背」按钮（支持 `?subject=...&book=...&must=1` 收藏直达）；
  - `lab-yy.js` 关卡条新增「⭐ 只看考前必背」切换开关与关卡星标 `★`。
- **八上历史逐课考前必背 22 条 (`data/key-points-lishi.js`)**：
  - 按最新统编八上中国近代史 7 单元完整补齐 1 条近代史总览 + 第 1 课～第 21 课逐课必背卡（历史速记 40 → 62 条，全科 313 → 335 条），核心填空答案规范加引号以精准适配手机点按遮罩与 A4 挖空默写纸打印。
- **防回归校验 (`tests/smoke.mjs`, `index.html`, `app.js`)**：同步全站 335 条文案，新增 `#pointMustBar` / `#pointMustBtn` 与历史数据零泄露断言。

## 2026-12-01 · Antigravity · 八年级上册后半学期语文核心知识点脱敏整合（速记 313 条 + 专题筛选 + 语英工坊 186 关 + 第 6 期语文听写音频）（main）
- **静态速记与 A4 默写轨 (`data/key-points-yuwen.js`, `key-points.{html,css,js}`)**：
  - 按统编版八年级上册后半学期教学结构新增 30 条脱敏核心考点（语文 60 → 90 条，全科 283 → 313 条，八上语文 10 → 40 条），全面覆盖第四/五单元 8 篇现代文读读写写/多音字/近义词与探究、第六单元 4 篇文言文（《得道多助，失道寡助》《富贵不能淫》《愚公移山》《周亚夫军细柳》）、课内外 9 首古诗词、新版统编八上必考名著《红岩》、病句盲区（文言词重复/主客颠倒/自相矛盾/杂糅歧义）与句子衔接排序、新闻/散文/说明文阅读，以及 6 大单元写作与应用文《邀请函》格式红线；
  - `key-points.html` / `key-points.js` / `key-points.css` 新增动态「专题筛选」下拉框（`#pointTopic`），支持按学科+册次+专题快速检索与一键打印针对性 A4 默写纸，为后续分批次接入各年级语文内容打好底座。
- **动态互动闯关与听写轨 (`data/yy-lab-data.js`, `lab-yy.{html,js}`, `assets/audio/yy-ep06.mp3`)**：
  - 《语英提分工坊》语文 5 大实战台精准扩容 +20 关（总计 166 → 186 关）：古诗排雷 30 → 36 篇、文言精译 16 → 21 篇（含第六单元全 5 篇，其中《富贵不能淫》开放免费）、名著排雷 12 → 13 部（新增《红岩》并开放免费）、阅读采分点 18 → 22 母题、文言与病句 18 → 22 关（新增文言词重复/逻辑矛盾/歧义手术与句子排序实战）；
  - 本机 `tts.bat` 合成语文第 6 期女声听写音频（`assets/audio/yy-ep06.mp3`，八上现代文高频字音字形与多音字红线听写），经 `whisper.bat --check` 复核通过。
- **全站文案对齐与防泄露校验 (`index.html`, `app.js`, `tests/smoke.mjs`)**：
  - 统一同步首页/弹窗/战报数字为 313 条速记、186 关语英工坊、10 期中英音频；在 `tests/smoke.mjs` 新增 `#pointTopic` 断言与零校本/学校名称泄露扫描。

## 2026-11-27 · Antigravity · 《语英提分工坊》V3 满血版（10 大实战台 166 关 + 9 期中英双语音频）＋ 中考题库全站切换 ¥99.9 与 3 人组团定价体系（main）
- **语英 V3 满血扩容与真实英文 MP3 (`data/yy-lab-data.js`, `lab-yy.{html,css,js}`, `assets/audio/yy-ep04..05.mp3`, `yy-en-01..04.mp3`)**：
  - 新增语文「📚 12 部必考名著导读排雷（含 A4 手卡打印）」+ 2 期本机女声听写（字音字形红线 / 文言古今异义）；
  - 新增英语「🗣️ 12 关情景交际与补全对话」+ 4 期本机离线美式男女双声 MP3（Zira + David），英语全部实战台卡片顶部常驻 `🔊 朗读` 按钮，首页 `📖 语英` 同步露出中英双语音频试听条。
- **定价体系重构为 ¥99.9 单买 + 3 人拼团每人 ¥59.9 (`index.html`, `app.js`, `functions/_pay.js`, `lab-x4m.*`, `lab-yy.*`, `key-points.js`, `models.js`, `knowledge.js`, `tests/smoke.mjs`, `promo-video/src/Zhongkao.tsx`)**：
  - 彻底移除中考站人工返现打款流程，替换为「3 人拼团一次发 3 个独立码，团长私信享专属优惠」（前端零泄露团长底价，已加 `smoke.mjs` 断言防回归）；双题库套餐同步调整为 ¥109.8，单人分享价 ¥79.9；重制演示视频更新结尾 CTA 价格与旁白（`?v=4`）。

## 2026-11-27 · Antigravity · 重制 52 秒新版全科三大主线使用演示视频（Remotion 实拍＋本机女声旁白）并同步替换双站（main）
- **全新 9 屏实拍与 Remotion 合成 (`promo-video/capture-zhongkao.cjs`, `promo-video/src/Zhongkao.tsx`)**：
  - 抓取最新 5 Tab 首页、《考点演播室》、数理化 395 点与 59 大压轴模型图鉴、《语英提分工坊》（古诗易错字排雷 + 英语作文 10→15 分升格）、253 条带口诀背诵遮罩默写纸与同步章节卷共 9 张 2× 手机端实拍截图；
  - 本机 `tts.bat` 合成专属女声旁白（`whisper.bat --check` 0.93 OK）叠轻快 BGM，Remotion 渲染 1590 帧并压缩为 3.22 MB（`+faststart`）＋ 69 KB 封面，同步更新至 `xiaosimen` 与 `tina-home`（`?v=3` 破缓存）。

## 2026-11-27 · Antigravity · 《语英提分工坊》V2 定型（8 大实战台 142 关：新增 16 篇文言必考句精译 + 12 篇英语短文填空与还原句子）（main）
- **语文第 4 台「📜 文言句精译」（16 篇必考课内文言，前 4 关免费）**：覆盖《桃花源记》《出师表》《岳阳楼记》《三峡》等 16 篇高频文言翻译句，逐词踩中古今异义/词类活用/宾语前置/通假字采分点，支持一键打印 **A4《中考 16 篇文言必考句精译手卡》**。
- **英语第 4 台「📰 短文与还原」（12 篇真题级微短文，前 3 篇免费）**：6 篇短文语法填空（提示词变形 + 无提示功能词，答完标考点标签）+ 6 篇还原句子（五选五，答完标代词/逻辑衔接线索），支持全篇 **🔊 英文朗读**。
- **全站同步定型**：`lab-yy.{html,css,js}` 升级为 9 格导航（桌面 9 列、手机 3×3 规整排布），首页 `📖 语英` 主线大卡、`index.html`、`tina-home`、`quiz-bank-app/admin.html` 与 `ALIX_SUITE_HANDOFF.md` 同步为 8 大实战台 142 关。

## 2026-11-27 · Antigravity · 三主线合龙收口：两座实验室接入云端同步与本周战报 ＋ 顶栏/弹窗/海报全量对齐三主线（main）
- **两座实验室通关进度接入本机/云端备份与本周战报 (`app.js`)**：
  - `createProgressBackup()` 顶层新增可选 `labs: { x4m, yy }`，通过 `readLabsBackup()` 向后兼容旧版备份文件，导入/云端恢复时同步写回 `xiaosimen-x4m-lab-v1` 与 `xiaosimen-yy-lab-v1`；
  - `openWeeklyPoster()` 战报长图新增 `小四门 X/57 关 · 语英 Y/114 关` 实验室进度展示；
  - `contentStatsHTML()` 补齐三大主线汇总指标。
- **顶栏、购买弹窗、分享海报与 JSON-LD 全量对齐 (`index.html`, `tests/smoke.mjs`)**：
  - 顶栏精简为 `演播室 / 语英工坊 / 速记默写 / 找题 / 进度` 适配小屏；
  - 全面清除残留的旧数字 `213 条` → `253 条`，并在购买弹窗、分享海报与 JSON-LD 完整展示全科三大提分主线；新增对应防回归冒烟断言。

## 2026-11-27 · Antigravity · 上线首页第 3 主线「📖 语英主线」＋《语英提分工坊》(lab-yy.html) ＋ 3 期同音字发音稿语文听写音频 ＋ 语英 90 条口诀补齐（main）
- **首页第 3 大主线 Tab (`app.js`, `styles.css`, `index.html`)**：
  - 首页导航扩展为 5 枚吸顶 Tab（`🎬 小四门 / 🎯 数理化 / 📖 语英 / 📝 同步真题 / 📕 错题更多`），补齐预留第 3 槽位；
  - `📖 语英` 主线内嵌「5 秒试玩：古诗文易错字排雷 + 英语作文 10→15 分一键升格」微体验、第 1 期古诗文易错字听写 1 秒试听条、6 大工坊快捷瓷砖，并直接联动当前学期已收录的 62 套语英整卷（语文 18 套 + 英语 44 套）；新增 `?go=lab-yy` / `?go=yy` 直达深链。
- **《语英提分工坊》独立专题页 (`lab-yy.html`, `lab-yy.css`, `lab-yy.js`, `data/yy-lab-data.js`)**：
  - 围绕文科“避坑、踩点、找线索、升格”设计 6 大差异化实战台（共 114 关，独立进度 key `xiaosimen-yy-lab-v1`）：语文古诗文易错字排雷 30 篇（前 6 关免费）、现代文/古诗阅读采分点公式对比 18 母题（前 4 关免费＋A4 速查卡打印）、文言一字多面与病句手术台 18 关（前 4 关免费）；英语词形与固定搭配 18 组（前 4 组免费＋原生英文朗读）、语法与微完形线索词破案 18 关（前 4 关免费）、中考作文 12 大主题 10→15 分三级升格与仿写组装（前 3 套免费＋A4 金句手卡打印）。
- **显示稿 / 发音稿分离的 3 期语文听写磨耳朵音频 (`assets/audio/yy-ep01..03.mp3`)**：
  - 针对古诗文生僻字/多音字（如 澹澹、竦峙、金柝、亵玩、绝巘、属引凄异、浩浩汤汤、陟罚臧否、麾下炙 等），采用「屏幕规范汉字显示稿 + 常见同音字 TTS 发音稿」分离方案，用本机 GPT-SoVITS 合成并逐期通过本机 `whisper.bat --check` 读音核验。
- **全站 253 条速记 100% 带口诀 (`data/key-points-yuwen.js`, `data/key-points-yingyu.js`, `key-points.html`)**：
  - 为语文 45 条与英语 45 条速记考点全部补齐 1 行 `mnemonic` 秒记口诀。
- **打包、埋点与回归护栏 (`tools/stage_pages_release.mjs`, `sitemap.xml`, `functions/api/_stats.js`, `tests/smoke.mjs`)**：
  - 新增 `lab-yy.{html,css,js}` 发布白名单与哈希版本替换、`sitemap.xml` 收录、`yy_lab_open / yy_lab_clear / yy_print / yy_audio_play` 埋点白名单与 `smoke.mjs` 语法防回归。
- **验证**：3 期音频 Whisper `--check` 核验、`validate.mjs`、`smoke.mjs`（43/43）与 `stage_pages_release.mjs` 全部通过。

## 2026-11-26 · Antigravity · 小四门主线首屏 C 位扶正 ＋ 《🎬 考点演播室》双人视频剧场（前 10 分钟免费试看）＋ Remotion 零成本双轨托管流水线（main）
- **首屏 C 位主线改造 (`app.js`, `styles.css`, `index.html`)**：
  - 首页顶部 4 枚吸顶 Tab 升级为 `🎯 提分双主线 / 🎬 小四门主线 / 📝 同步与真题 / 📕 错题与更多`；
  - 默认首屏第 1 张主卡直接展示《小四门王牌主线大卡》（《考点演播室》入口＋首页内嵌第 1 期免费历史故事 1 秒迷你试听条＋4 科 57 关趣味闯关 2×2 磁贴＋253 条带口诀 A4 默写纸），家长 0 点击即刻看见并试听试玩；新增 `?go=studio` 直达深链。
- **《🎬 考点演播室》视频剧场与考点横幅书签 (`data/x4m-shows.js`, `lab-x4m.html`, `lab-x4m.css`, `lab-x4m.js`, `functions/api/_stats.js`)**：
  - 升级 6 格导航栏并置顶 `🎬 考点演播室`（支持 15–20 分钟男女双主持 Remotion 视频节目、0.8×–1.5× 倍速、±15s、**前 10 分钟 / 600 秒免费试看门禁**、以及与画面考点横幅 1:1 同步的可点击跳转考点书签），新增 `x4m_studio_open` / `x4m_studio_play` 埋点。
- **大体积 Remotion 视频零成本双轨上架流水线 (`tools/pack_show_video.ps1`, `tools/publish_show.mjs`, `docs/REMOTION_SHOW_SPEC.md`)**：
  - 提供本机 `ffmpeg` `-tune animation` 一键瘦身与截封面脚本（15–20 分钟压至 ~16–25 MB）、双轨上架脚本（`--target local` 或 Cloudflare R2 永久免费 10 GB `--target r2`），以及可直接发给 Claude Code 的 Remotion 规格对接单。
- **验证**：`validate.mjs`、`smoke.mjs`（40/40）、`stage_pages_release.mjs` 与线上 390×844 移动端实测通过。

## 2026-11-26 · Antigravity · 上线《🎮 小四门反死记硬背实验室》(lab-x4m.html) ＋ 小四门 123→163 条权威勘误与口诀扩容 ＋ 6 期本机女声故事音频（main）
- **小四门 123 条旧考点全量事实勘误 ＋ 新增 40 条高频漏点 ＋ 全量补齐「💡 一句话秒记口诀」(`data/key-points-{daode,lishi,dili,shengwu}.js`, `key-points.js`, `key-points.css`, `key-points.html`)**：
  - 核对 2022 义教课标与新人教版教材，道法（33→43）、历史（30→40）、地理（30→40）、生物（30→40）共 163 条小四门考点全部加配 `mnemonic` 秒记口诀并同步接入双层零透字遮罩与 A4 挖空默写纸，全科速记总量增至 **253 条**。
- **《🎮 小四门反死记硬背实验室》(`lab-x4m.html`, `lab-x4m.css`, `lab-x4m.js`, `data/x4m-lab-data.js`, `assets/audio/x4m-ep01..06.mp3`)**：
  - 按四科不同记忆规律打造 4 套互动闯关（历史时间轴排雷 12 关、道法 30 秒生活小判官 18 关、地理因果多米诺 15 关、生物生命流程大冒险 12 关，共 57 关，每科前 3 关免费）；
  - 配套 6 期本机 GPT-SoVITS 专属女声故事磨耳朵音频（全部逐句通过本机 `whisper.bat --check` 查漏字 `OK`，前 4 期免费试听，支持 0.8×–1.5× 倍速、±15s、连播与零透字逐字文稿遮罩）。
- **入口与发布同步 (`index.html`, `app.js`, `sitemap.xml`, `tools/stage_pages_release.mjs`, `functions/api/_stats.js`)**：
  - 顶栏、小四门专区与速记页均新增实验室入口，支持 `?go=lab-x4m` 深链，新增 `x4m_lab_open` / `x4m_lab_clear` / `x4m_audio_play` 埋点并同步 `sitemap.xml` 与发布白名单。
- **验证**：音频逐句 Whisper 100% `OK`、`validate.mjs`（253 条速记）、`smoke.mjs`（40/40）、`stage_pages_release.mjs` 与线上 390×844 移动端实测通过。

## 2026-11-26 · Antigravity · 上线《初中数理化 59 大名师压轴模型速查图鉴》(models.html) ＋ ?pt= 单点直达 ＋ 买前 3 问与 SEO 补齐（main）
- **59 大压轴模型公开图鉴与 A4 手册 (`tools/build_knowledge.mjs`, `models.html`, `models.css`, `models.js`)**：
  - 构建期自动读取 `math/physics/chemistry` 全部 59 个 `sp` 压轴模型生成静态语义化 HTML `models.html`（含 SVG 配图缩略、核心通法口诀、学科筛选、关键词过滤、零透字背诵遮罩、`ItemList` JSON-LD）；支持一键打印《A4 压轴口诀速查手册》（前 10 大镇站模型免费预览，全套 59 个归入 ¥19.9 完整版）。
- **任意知识点单点直达与转化精修 (`app.js`, `knowledge.js`, `index.html`, `styles.css`, `knowledge.css`)**：
  - 支持 `?pt=<pointId>` 1 秒直达对应知识点的 4 步微课；搜索热搜栏新增「🏆 59 大压轴模型图鉴 & A4 手册 →」入口；
  - 解锁弹窗新增折叠式「买前最常问的 3 个问题」（跨版本通用/3 台云端同步/闲鱼发货激活，零退款词），同步更新分享海报文案至 395 点 / 59 大压轴模型 / 213 条默写纸。
- **SEO 与发布配置 (`robots.txt`, `sitemap.xml`, `tools/stage_pages_release.mjs`, `functions/api/_stats.js`)**：
  - 补齐 `robots.txt`、`sitemap.xml`、`canonical` 与 `WebSite` JSON-LD，新增 `x4m_models_wall` / `x4m_models_print` 埋点并同步注册发布白名单。
- **验证**：`build_knowledge.mjs`、`validate.mjs`、`smoke.mjs`（40/40）、`stage_pages_release.mjs` 与线上 390×844 移动端实测通过。

## 2026-11-26 · Antigravity · 补齐 10 大全国中考名师压轴模型（395 点 / 125 大题 / 129 详讲 / +8 SVG）与搜索引擎全文关键词升级（main）
- **新增 10 大名师高频压轴模型 (`knowledge-src/*/sp-*.json`, `capstone-essays.json`, `deep-guides.json`, `assets/knowledge/*/sp/*.svg`)**：
  - 数学 +8 点（`math-sp-p25`..`p32`）：婆罗摩笈多模型、阿氏圆、费马点、十字架＋赵爽弦图、鸡爪与对角互补、12345 模型、逆等线模型、平行线猪蹄/铅笔/锯齿拐点＋建系与斜化直通法（配 6 张几何 SVG）；
  - 物理 +1 点（`physics-sp-p13`）：杠杆最小力作图与动态杠杆＋滑轮组穿绳最省力（配 `p13-lever-min.svg`）；
  - 化学 +1 点（`chemistry-sp-p14`）：万能瓶（多功能瓶）与气体制取净化全流程（配 `p14-bottle.svg`）；
  - 全初中升级至 **395 个知识点与名师模型（数学 241 / 物理 98 / 化学 56）、125 道解答大题、129 套名师详讲**，零改动既有 385 点与旧题 ID。
- **搜索引擎彻底升级 (`tools/build_knowledge.mjs`, `knowledge.js`, `functions/api/_stats.js`)**：
  - 构建期为每个知识点自动抽取紧凑 `kw` 关键词索引写入 `knowledge-index.js`；
  - `KP_ALIASES` 扩充至 60+ 组名师模型与易错字同义映射（`档↔挡`、`滤液滤渣↔滤渣滤液`、`安阻法/伏阻法/单表法`、`一线三垂直/K字`、`子母相似/反A/反8`、`铅垂法/铅垂高` 等），并加入双字分词容错评分；
  - 未命中时自动带词跳往个人主页留言框预填（`?panel=feedback&q=...`）并上报匿名 `kp_search_miss`。
- **验证**：80+ 名师模型全量搜索回归（100% 命中）、`build_knowledge.mjs`、`validate.mjs`、`smoke.mjs`（40/40）、`stage_pages_release.mjs` 与线上 390×844 手机端实测通过。

## 2026-11-26 · Antigravity · 重制 39 秒高清女声语音使用演示视频与封面图（main）
- **全新 1080×1920 演示视频与封面 (`assets/video/zhongkao-demo.mp4`, `zhongkao-demo-poster.jpg`, `app.js`, `index.html`)**：
  - 使用 Chrome 2× Retina 实拍最新版 7 大高光模块（自家孩子亲用期中提分首页、385 点秒搜与焦耳定律矢量图、名师 4 步微课＋零透字遮罩、防背答案变式验收、语文/英语＋小四门 213 条 A4 挖空默写纸、考前 7 天急救包＋本周战报、3 分钟快测与同步卷），搭配本机 GPT-SoVITS 专属女声配音（7/7 句 Whisper 查漏字 `OK`）、同步大字字幕、轻快 BGM 与交互音效，成片 38.7 秒 / 4.67 MB（`+faststart`），更新按钮文案为 `▶ 39 秒看怎么用` 与 `?v=2` 防缓存。
- **验证**：`ffprobe` 规格检查、抽帧视觉验收、`validate.mjs`、`smoke.mjs`（40/40）、`stage_pages_release.mjs` 与线上 390×844 移动端实测通过。

## 2026-11-26 · Antigravity · Phase 8 全科考点速记与默写（新增语文 45 条＋英语 45 条，共 213 条）与全链路直达/埋点（main）
- **新增语文 45 条与英语 45 条全科考点速记与默写 (`data/key-points-yuwen.js`, `data/key-points-yingyu.js`, `key-points.html`, `key-points.js`, `key-points.css`, `tests/validate.mjs`)**：
  - 语文 45 条覆盖七上至九下必背古诗文理解性默写与易错字红线（观沧海、次北固山下、论语十二章、木兰诗、陋室铭、爱莲说、三峡、记承天寺夜游、黄鹤楼、使至塞上、钱塘湖春行、桃花源记、小石潭记、茅屋为秋风所破歌、卖炭翁、岳阳楼记、醉翁亭记、水调歌头、行路难、酬乐天扬州初逢席上见赠、鱼我所欲也、送东阳马生序、曹刿论战、出师表、破阵子、江城子、过零丁洋、山坡羊·潼关怀古等）、文言虚词（之/而/以/其/于）与实词、修辞/病句/成语/标点及阅读答题模板。
  - 英语 45 条覆盖七上至九下高频固定搭配与易混词辨析（used to / be used to、remember/stop doing/to do、spend/cost/take/pay、borrow/lend/keep、say/speak/talk/tell、look for/find/find out、few/little、so/such...that、too...to/enough、neither/either/both、in front of、across/through/over、because/because of 等）、AAA/ABB/ABC 不规则动词分组、核心从句与书面表达模板。
  - `key-points.html` 升级为「全科考点速记与默写（语英＋小四门共 213 条）」，桌面 6 列 / 手机 3×2 网格，同步更新打印提示文案与 `tests/validate.mjs` 全科校验；全部 213 条屏幕背诵遮罩与 A4 挖空默写纸实现 0% 漏遮、0 破损 HTML。
- **直达链接 (`?go=...`) 与 Phase 7/8 埋点 (`functions/api/_stats.js`, `app.js`, `knowledge.js`, `index.html`)**：
  - `TRACK_EVENTS` 新增 `x4m_weekly_poster`、`x4m_sprint7_open`、`x4m_variant_check`，分别接入 `openWeeklyPoster`、`openSprint7` 与 `startVariantCheck`。
  - `jumpToGoTarget` 扩展支持 `?go=sprint7`、`?go=quick-diag`、`?go=weekly-poster`、`?go=yuwen`、`?go=yingyu`；顶栏入口升级为「速记默写」，递增静态资源版本并更新 `UPDATE_LOG`。
- **验证**：213 条全量遮罩与零退款词校验、`node tests/validate.mjs`、`node tests/smoke.mjs`（40/40 PASS）与 `node tools/stage_pages_release.mjs` 全部通过。

## 2026-11-26 · Antigravity · Phase 7 三大高杠杆学习功能：错题变式验证、本周补缺战报长图与考前 7 天急救包（main）
- **错题本「🔄 换一道同类变式题验证（防背答案）」(`app.js`, `knowledge.js`, `styles.css`)**：
  - 错题本、到期复习、曾错题、错题订正及知识点错题支持一键点击「🔄 换一道同类变式题验证」：数理化知识点题通过 `KnowledgeHub.findVariantQuestions` 自动抽取同知识点的另一道未练/非重复题；同步卷与小四门题自动抽取同章节/同科目的另一道不同题，进入 `防背答案变式验收` 单题专练；答对弹出正向反馈并可一键返回原错题队列。
  - 错题本与首页计数同步纳入数理化 `kp-*` 知识点错题（`kpRecordCount` / `withKpExtras`），完整保留 `xiaosimen-quiz-v1` 结构与方案 A 免费/完整版边界。
- **一键生成《本周孩子补缺战报》720×980 Canvas 长图 (`app.js`, `knowledge.js`)**：
  - 在首页「🎯 补缺主线」主卡片与「📕 错题与小四门」错题区新增「📊 生成本周补缺战报」入口；基于 `localStorage` 真实进度绘制 720×980 书香教研风 Canvas 长图（累计答题、正确率、连续学习天数、已练知识点与错题本状态、鼓励小结及 `https://x4m.cc.cd/?from=weekly-poster` 二维码），在 `<dialog>` 中支持长按存图与 PNG 下载。
- **🔥「考前 7 天急救包」(`knowledge.js`, `knowledge.css`, `index.html`)**：
  - 在「🎯 补缺主线」主卡片新增「🔥 考前 7 天急救包」弹窗，按当前所选学期自动生成 Day 1–Day 7（每天 15 分钟）冲刺清单（Day 1 快测摸底、Day 2–4 每天 2 个薄弱/高频核心点直达微课、Day 5 清错题+印 A4 错题卷、Day 6 练 2 道解答大题、Day 7 开启背诵遮罩速览防错红线）；打卡状态独立持久化至 `xiaosimen-sprint7-v1`。
- **缓存版本与日志 (`index.html`, `app.js`, `CHANGELOG.md`)**：递增 `styles.css?v=23`、`knowledge.css?v=3`、`knowledge.js?v=5`、`app.js?v=31` 并更新 `UPDATE_LOG`。
- **验证**：`node tests/validate.mjs`、`node tests/smoke.mjs`（40/40 PASS）与 `node tools/stage_pages_release.mjs` 全部通过。

## 2026-11-26 · Antigravity · 背诵遮罩彻底根治（0 透字 + 0 漏遮）、首页亲用期中提分标语与吸顶质感升级（main）
- **双站背诵遮罩物理零透字与 100% 覆盖 (`knowledge.js`, `knowledge.css`, `key-points.js`, `key-points.css`, `key-points.html`)**：
  - 升级 `maskKpText`（数理化 385 点微课）与 `maskKeywords`（小四门 123 点速记及 A4 挖空默写纸）为「学科语义词库 + 100% 核心结论兜底」双引擎，将漏遮率分别从 43% / 75% 降至 **0%**。
  - `.kp-blank` 与 `.pt-blank` 改用内外双层 `.mask-inner` 物理隐身（`opacity: 0; visibility: hidden; -webkit-text-fill-color: transparent`），彻底消除透字，并在工具栏新增「全部揭晓 / 全部重遮」快捷按钮。
- **自家孩子亲用 ＋ 期中提分信任标语与界面精修 (`app.js`, `index.html`, `styles.css`)**：
  - 首页 Hero 新增书香手记风 `.hero-story-banner`，真诚说明“写给自家孩子用的中考提分题库，本次期中考从年级中上游冲进名列前茅”与按点补缺闭环；同步更新解锁弹窗与「为什么做这个题库」故事卡。
  - 首页 4 大 Tab 升级毛玻璃吸顶导航，触控高度统一至 44px；更新静态资源版本号与 `UPDATE_LOG`。
- **验证**：遮罩零漏网脚本全量校验（0% 漏遮）、`validate.mjs`、`smoke.mjs`（40/40）、`stage_pages_release.mjs` 与线上 390×844 手机端实测通过。

## 2026-11-26 · Antigravity · 模块 4：再补 15 个数理化细粒度高频考点（385 点 / 115 大题 / 119 详讲 / +6 SVG）（main）
- **新增 15 个高频细粒度知识点 + 120 道分层题 + 15 道解答大题 + 15 套名师详讲 + 6 张教学 SVG (`knowledge-src/*/*.json`, `capstone-essays.json`, `deep-guides.json`, `assets/knowledge/*/*/*.svg`, `data/knowledge-*.js`)**：
  - 数学 +6 点（227→233）：`math-7a-p42` 降幂/升幂与不含某项求值、`math-7b-p39` 坐标系图形规律与动点坐标、`math-8a-p37` 三角形角平分线三大夹角模型与飞镖/8字模型（配 `p37-angmodel.svg`）、`math-8b-p33` 一次函数动点几何面积与分段函数、`math-9a-p37` 二次函数交点式与对称性巧算、`math-9b-p21` 黄金分割与位似中心坐标变换；
  - 物理 +5 点（92→97）：`physics-8a-p24` 斜面测平均速度实验（配 `p24-slope.svg`）、`physics-8a-p25` 晶体熔化与水沸腾实验对比（配 `p25-melt.svg`）、`physics-8b-p22` 固体切割叠放与 `p=ρgh`、`physics-9a-p24` 串并联电路设计与互画（配 `p24-design.svg`）、`physics-9a-p25` 焦耳定律 U 形管实验探究（配 `p25-joule-exp.svg`）；
  - 化学 +4 点（51→55）：`chemistry-9a-p22` 一氧化碳还原氧化铜/氧化铁实验（配 `p22-co.svg`）、`chemistry-9b-p18` 配制一定溶质质量分数溶液与误差分析、`chemistry-9b-p19` 常见物质俗名颜色与特征沉淀速查专练、`chemistry-9b-p20` 粗盐提纯与铵态氮肥检验；
  - 全部采用尾部顺延 `pNN` 追加，既有 370 点与旧题 ID 零变动。
- **同步体量文案与更新日志 (`index.html`, `app.js`)**：刷新购买弹窗与分享海报文案为 `385 个知识点 / 115 道解答大题 / 119 套名师详讲`，新增用户可见 `UPDATE_LOG`。
- **验证**：`node tools/build_knowledge.mjs`、`node tests/validate.mjs`、`node tests/smoke.mjs` 与 `node tools/stage_pages_release.mjs` 全部通过，6 张新 SVG 已核验写入 `.deploy-pages`。

## 2026-11-26 · Antigravity · 全初中知识点秒搜直达、补齐 12 个数理化高频盲区点（370 点 / 100 大题 / 104 详讲）与同步更新日志（main）
- **全初中知识点秒搜直达 (`knowledge.js`, `knowledge.css`)**：在首页主线卡片与目录页顶部新增跨学科/跨学期/跨教材版本搜索框（内置 16 组口语与跨版本别名映射 + 6 枚热搜胶囊），输入关键词毫秒级直达对应《名师 4 步通关微课》；搜不到时引导家长留言补题。
- **补齐 12 个真实高频盲区知识点 + 9 张教学 SVG + 24 套初一/初二详讲 (`knowledge-src/*/*.json`, `capstone-essays.json`, `deep-guides.json`, `assets/knowledge/*/*.svg`, `data/knowledge-*.js`)**：
  - 数学 +6 点（旋转动角与双角平分线、尺规作图 5 大基本作图、分组分解法、中点四边形、增长率/握手/面积模型、统计图表与概率综合大题）；
  - 物理 +3 点（平面镜成像实验探究、多物体叠放受力与摩擦力方向、串并联电路故障速判）；
  - 化学 +3 点（装置气密性检查、金属与酸反应四大经典图像、数字化传感实验与常见物质俗名沉淀总表）；
  - 全初中升级至 **370 个知识点、100 道规范解答大题、104 套名师详讲档案**（既有 358 点与全部旧题 ID 零变动）。
- **同步用户可见更新日志 (`app.js`, `index.html`)**：补充 3 条面向家长和孩子的真实学习干货更新日志，刷新购买弹窗体量数字为 `370 个知识点 / 100 道解答大题`。
- **验证**：`node tools/build_knowledge.mjs`、`node tests/validate.mjs`、`node tests/smoke.mjs`（40/40 通过）与 `node tools/stage_pages_release.mjs` 全部通过。

## 2026-11-26 · Antigravity · 首页全初中体量全景展示、初三下物理总复习串联点与自用/调价文案升级（main）
- **数理化全初中体量全景展示 (`knowledge.js`, `knowledge.css`)**：修正首页仅显示单学期点数（如初三下数学显示 20 点、物理显示 9 点）导致的体量误解；升级为清晰展示全初中三科 358 个知识点（数学 221 点 / 物理 89 点 / 化学 48 点）＋ 本学期点数 ＋ 全册快捷入口胶囊，目录页学期标签同步标出每学期点数。
- **补强初三下物理总复习 (`knowledge-src/physics/9b-4.json`, `capstone-essays.json`, `deep-guides.json`, `data/knowledge-physics-9b.js`, `data/knowledge-index.js`)**：新增「中考物理总复习串联」4 个高频跨册串联知识点（32 道分层题 + 4 道解答大题 + 4 套名师详讲，全库扩至 358 点、88 道解答大题、68 套详讲），既有题目 ID 零变动。
- **价值与调价说明升级 (`index.html`, `app.js`, `styles.css`)**：在首页权益横幅与购买弹窗统一说明「作者自家孩子同步自用、每天持续完善、内容价值远超 ¥19.9、后期会调价、已购用户长期不限使用」，并把购买弹窗 3 处旧数字 `36 道` 同步刷新为 `88 道解答大题`。
- **验证**：`node tools/build_knowledge.mjs`、`node tests/validate.mjs`、`node tests/smoke.mjs`（40/40 通过）与 `node tools/stage_pages_release.mjs` 全部通过。

## 2026-11-26 · Antigravity · 主线知识点做透：《名师 4 步通关微课》、解答大题扩至 84 道、64 套详讲档案与 215 道核心短解析提质（main）
- **王牌模块《名师 4 步通关微课》(`knowledge.js`, `knowledge.css`, `tools/build_knowledge.mjs`)**：
  - 单点页升级为 4 步通关闭环：① 考点速通卡新增「👁️ 一键背诵遮罩」与名师详讲区（🎯 题眼识别 / 🧭 名师通法 3 步走 / 🔀 常考变式对照 / 👨‍👩‍👧 家长 30 秒抽查提问卡）；② 例题升级为互动式逐层揭晓（不直接剧透答案）；③ 练习重塑为 3 关阶梯闯关面板（基础稳拿 / 提分变式 / 拓展+压轴大题）与 `★☆☆ → ★★★` 三星通关墙；④ 章节列表显示三星徽章、`名师详讲` 标记与本章通关率进度条，A4 打印页同步纳入题眼识别与家长抽查卡。
- **解答大题翻倍扩充至 84 道 (`knowledge-src/capstone-essays.json`)**：在既有 36 道基础上新增 48 道规范解答大题（补齐全部 `sp` 专题剩余 12 个缺口，使 48/48 专题 100% 配齐压轴大题；并为初二/初三核心拉分同步章新增 36 道同步解答大题：数学 18 道、物理 10 道、化学 8 道），每道均含分步审题思路、采分点自评、规范解答示范与阅卷扣分红线；保留全部既有题目 ID 与免费额度不变。
- **64 套名师详讲档案 + 12 张缺失专题 SVG + 215 道短解析扩写 (`knowledge-src/deep-guides.json`, `assets/knowledge/*/sp/*.svg`, `knowledge-src/*/*.json`)**：
  - 覆盖全部 48 个中考专题与 16 个初二/初三最高频拉分同步点；为 12 个依赖图形的 `sp` 无图专题补齐 320×210 教研风矢量 SVG；扩写 10 个核心拉分同步章全部 215 道偏短解析（统一补齐「思路依据 + 避坑提醒」）。
- **验证**：`node tools/build_knowledge.mjs`、`node tests/validate.mjs`、`node tests/smoke.mjs`（40/40 通过）与 `node tools/stage_pages_release.mjs` 全部通过。

## 2026-11-26 · Antigravity · 错题本一键印 A4 错题重做卷、《学情体检单》长图裂变、小四门背诵遮罩与 A4 默写纸（main）
- **错题本 A4 重做卷 (`app.js`, `styles.css`, `functions/api/_stats.js`)**：在错题与收藏卡片新增「一键印出专属 A4 错题重做卷」（支持当前错题/全部曾错题，自动汇总数理化知识点、同步卷、早鸟卷与小四门错题，免费体验样卷 3 题、完整版无限打印），新增 `wrong_print` 埋点。
- **《孩子学情体检单》长图分享 (`knowledge.js`, `app.js`, `functions/api/_stats.js`)**：体检单新增「📸 保存《学情体检单》长图」（Canvas + `qrcode.js` 生成含掌握率、红绿薄弱点、3 天补缺建议与 `x4m.cc.cd` 二维码长图），新增 `kp_rx_poster` 埋点。
- **小四门考点速记升级 (`key-points.html`, `key-points.js`, `key-points.css`)**：新增「👁️ 背诵遮罩模式」与「🖨️ 打印 A4 速记单 / 📝 打印 A4 挖空默写纸」（免费印每科前 5 条、完整版印全部 123 条），修正页脚旧称 `返回小四门题库` → `返回爱丽克丝中考题库`，新增 `recite_print` 埋点。
- **验证**：`node tests/validate.mjs`、`node tests/smoke.mjs`（40/40 通过）与 `node tools/stage_pages_release.mjs` 全部通过。

## 2026-11-25 · Antigravity · 数理化 36 道压轴解答大题、3 分钟快测《学情体检单》、教研风 A4 卷与首页/收银台转化升级（main）
- **数理化知识点补缺深化（`knowledge-src/capstone-essays.json`、`tools/build_knowledge.mjs`、`data/knowledge-*-sp.js`、`data/knowledge-index.js`、`knowledge.js`、`knowledge.css`、`functions/api/_stats.js`）**：
  - 核对 `D:\资料归档\审计`（实际存放 2025-2026 全国中考真题汇总）与线上库：确认线上题库 0 空答案 / 0 空解析，13 套 `ansPages=0` 的 2026 扫描原卷末尾均自带官方参考答案页。
  - 新增 36 道中考压轴解答大题（数学 18 道、物理 10 道、化学 8 道，含分步审题思路 `method`、采分点自评 `points`、规范解答 `sample` 与阅卷提醒），按方案 A 设为完整版专属（`kpFree: false`），所有既有免费承诺与旧题目 ID 100% 保持不变；将数学 `sp` 的「中考计算保底与防错」移至压轴模型章节之后；修正 `chemistry/sp-1.json` 中 `kp-chemistry-sp-p01-01` 解析笔误（`D 顺序错误` → `A 顺序错误`）。
  - 新增「3 分钟免费快测（8 题阶梯摸底）」，交卷输出《孩子学情体检单》（掌握率进度条、红/绿逐点标注、本周 3 天补缺清单、一键预览/打印专属 A4 卷）；升级名校教研风 A4 补缺卷（难度标签、解答题横线步骤留白区、独立家长核对与引导页）及首页零门槛样卷预览入口；新增 `kp_quick_diag_start`、`kp_quick_diag_done`、`kp_print_preview` 埋点。
- **首页减负与极简闲鱼收银台（`index.html`、`app.js`、`styles.css`、`assets/proof/xianyu-rating.webp`）**：
  - 首页 Hero 内嵌 6 学期快捷切换与信任条，新增吸顶 4 标签导航（补缺主线 / 同步与真题 / 错题与小四门 / 说明与更多），默认聚焦数理化补缺主线，兼容 `?go=earlybird/xsc/sync` 与找题跳转。
  - 重构 `#unlockDialog`：增加纸质教辅 vs ¥19.9 一次买断对比卡、闲鱼 100% 好评缩略图（点击放大）与 3 步防迷路图解；默认主推 ¥19.9 直接买（复制口令给出切闲鱼 App 指引），将分享省 5 元与邀 3 人返现收进折叠条（带邀请码自动展开）；按站长要求移除原 `index.html` 的「无法使用全额退」，全站零退款承诺。
- **验证**：`node tools/build_knowledge.mjs`、`node tests/validate.mjs`、`node tests/smoke.mjs`（40/40 通过）与 `node tools/stage_pages_release.mjs` 全部通过。

## 2026-11-25 · Antigravity · 全站体检优化：移除大陆白屏字体阻塞、发布瘦身 11.6 MB、知识点补缺与做题体验多项修复（main）
- **首屏与国内访问速度根治（`index.html`、`app.js`、`tools/stage_pages_release.mjs`、`assets/national/`）**：
  - 移除 `<head>` 中渲染阻塞的 `fonts.googleapis.com` 外部字体样式表（中国大陆移动网络访问常卡顿 15～60 秒白屏），改由系统原生中文字体栈零延迟渲染。
  - 解除首屏带宽竞争：将小四门 2.65 MB 题库后台拉取推迟至首屏渲染完毕后的浏览器空闲时段（`requestIdleCallback`），点击小四门、打印、本周一卷或找题时按需即刻触发。
  - 将 `assets/national/` 下 72 张高体积 PNG 题图（7.54 MB）全部转为高清 WebP（1.16 MB），节省 6.38 MB（压缩率 84.6%），同步更新 `data/national`、`data/knowledge-*`、`data/national-catalog.js` 与 `english-src` 引用。
  - `tools/stage_pages_release.mjs` 排除已废弃的旧版 base64 图库 `data/figures.js`（5.09 MB）与 `data/figures-2.js`（145 KB），发布产物合计瘦身 11.6 MB。
- **知识点补缺补漏模块修复（`knowledge.js`、`app.js`）**：
  - A4 补缺卷打印接入 `window.QuizReferrals.print` 并等待图片解码，解决微信 / 抖音 / QQ 内置浏览器点「立即打印」毫无反应的痛点；补齐多选题选项、判断题「正确/错误」与主观题答案的打印格式。
  - 去除硬编码的过时数字（原写死「221 个知识点、1,768 道题」），改为从 `KNOWLEDGE_INDEX` 实时汇总数理化全部 354 个知识点与 4,600+ 道分层题及真题。
  - 修复诊断满分后点击「去挑战专题与压轴」未携带学科参数（物理/化学可能错跳）的缺陷，以及「整理中」占位文案与回退按钮写死「数学 / 初一上学期」的缺陷。
  - 补齐顶部「找题」按钮从 `#knowledge` 返回首页时清理 hash，并增加 `KnowledgeHub.refresh()` 以响应登录状态更新。
- **做题、搜索与全国真题交互修复（`app.js`、`national-exams.js`、`national-exams.css`）**：
  - 修复早鸟卷 / 小升初等限时免费卷做完后点「重练本卷错题」被 `FULL_ONLY_MODES` 误拦截弹购买窗的 Bug。
  - 修复 495 道主观大题（早鸟卷 / 同步卷 / 小升初）在已有完整得分点与参考示例下底部仍显示刺眼「暂无解析」的问题。
  - 修复小四门后台加载完成后首页「错题本 / 到期复习 / 曾错题 / 收藏题」计数未刷新、动态插入的「主观题提分」卡片按钮无响应（缺 `[data-mode]` 绑定）、`STAGE_HINT` 被双重转义等 3 处同步缺陷。
  - 重构「全题库找题」：新增中文输入法 `compositionstart/compositionend` 兼容、250ms 防抖与搜索序号防乱序，将单字触发 183 文件并发（7.75 MB）改为按科目按需分批加载（每批并发 6 个）并显示进度。
  - 全国真题页「地区 / 年份」筛选按当前科目动态联动，英语按题型练优先尊重当前地区/年份筛选；原卷阅读器操作栏吸顶（`position: sticky`），点「显示答案」局部展开不重绘原卷图片且自动平滑滚动到答案区；`/api/access/free-status` 与 `/api/access/status` 完成后同步刷新 `#national` 页面。
- **缓存升级（`sw.js`、`index.html`）**：`sw.js` 缓存名升至 `elx-quiz-v15`，同步更新静态资源版本号。
- **验证**：`node tests/validate.mjs`、`node tests/smoke.mjs`（40/40 通过）、`node tools/stage_pages_release.mjs .deploy-preview` 及全库 198 套试卷 / 354 知识点图片零死链校验全部通过。

### 2026-11-24 — 物理初二下（8b）知识点精练上线
- 新增 `physics/8b`（运动和力、压强、浮力、功和机械能、简单机械）5 章 20 个知识点、160 道原创梯度新题（单选答案均衡分布 A25/B25/C24/D24），归位 154 道八下物理旧题。
- 新增 15 张初二下物理矢量 SVG 配图（重力与测力计、惯性斜面、二力平衡、滑动摩擦力、固体/液体压强、托里拆利、流体伯努利、称重法/阿基米德/浮沉、单摆、杠杆力臂、滑轮组、斜面）。

新记录写在最上面。格式：日期 · 改动 · 原因 · 验证 · 分支/提交。面向买家的说明另写在 `app.js` 的 `UPDATE_LOG`。

## 2026-11-24 · Gemini · 开启物理“按知识点补缺补漏”并上线初二上学期物理（6 章 22 点、176 题、11 幅 SVG 图）（main）
- 改动：在 `tools/build_knowledge.mjs` 与 `knowledge.js` 打通 `数学 / 物理` 双科切换（首页、详情页、A4 打印卷与诊断提分处方卡全通用）；新增 `knowledge-src/physics/8a-1.json`～`8a-6.json`（机械运动 4 点、声现象 3 点、物态变化 4 点、光现象 4 点、透镜及其应用 3 点、质量与密度 4 点，共 22 点 176 道原创分层题），绘制 11 幅精确 SVG 物理图（刻度尺、s-t 图、声波、熔化/沸腾曲线、反射/平面镜/折射/透镜光路、m-V 图），并归位八上物理旧题。
- 验证：`node tools/build_knowledge.mjs`、`node --check app.js && node --check knowledge.js`、`node tests/validate.mjs`、`node tests/smoke.mjs`（40/40 通过）及本地预览打包均通过。

## 2026-11-24 · Gemini · 全库质检修复：清零草稿残留、消除 29 处“接上题”断链与 2 处无图“如图”（main）
- 改动：对初一上～初三下及专题与压轴全部 1,768 道数学题和 221 张卡片做全库扫描，修复 4 类影响家长信任的隐患：① 清理 `sp-4.json` p17 卡片公式中 1 处草稿自问残留；② 将全部 29 处“接上题”（含 4 道独立诊断题与多道拓展题）改为条件完全独立的题干，避免诊断/冲高/错题本/打印卷出现上下文断链；③ 修复 2 处含“如图”但缺配图的题（`9b-2.json` p10 第 3 题去掉“如图”，`sp-4.json` p16 第 7 题补挂 `p16-hbg.svg`）；④ 为 `7a-2.json` 中 13 道负整数填空补齐半角/全角负号双兼容。
- 验证：复检四项指标全部清零（0/0/0/0）；`node tools/build_knowledge.mjs`、`node --check app.js && node --check knowledge.js`、`node tests/validate.mjs`、`node tests/smoke.mjs`（40/40 通过）均通过。

## 2026-11-24 · Gemini · 数学补缺新增「薄弱知识点一键 A4 打印卷」与「诊断交卷提分处方卡」（main）
- 改动：在 `knowledge.js` 与 `knowledge.css` 新增站内 A4 打印预览层（含速记卡、带 SVG 配图练习题及独立分页「参考答案与解析」，兼容手机/微信 WebView 且严格遵循免费/完整版边界），列表页支持“打印薄弱 A4 卷”，单点页支持“打印本点 A4 卷”；在 `knowledge.js` 新增 `summaryRxHTML` / `wireSummaryRx` 并接入 `app.js` `renderSummary()`，知识点诊断交卷后直接输出薄弱点清单、预计提分空间、一键集中补弱、一键打印本次薄弱卷及未解锁引导。
- 验证：`node --check app.js && node --check knowledge.js`、`node tests/validate.mjs`、`node tests/smoke.mjs`（40/40 通过）及本地预览打包均通过。

## 2026-11-24 · Gemini · 完善数学全链路：新增“专题与压轴”（6 章 24 个高频模型/保底点）及分层练题入口（main）
- 改动：在 `tools/build_knowledge.mjs` 新增 `sp`（专题与压轴）标签；新增 `knowledge-src/math/sp-1.json`～`sp-6.json`，覆盖中考计算保底与防错（4 点）、全等与辅助线模型（5 点）、相似与圆综合压轴（4 点）、几何最值压轴模型（4 点）、二次函数压轴综合（4 点）、代数压轴与中考新定义（3 点），共 24 个专题点、192 道原创分层题及 15 幅精确 SVG 矢量图（`assets/knowledge/math/sp/`）。
- 链路优化：在 `knowledge.js` 首页知识点主卡片新增“专题与压轴”直达入口，在知识点详情页新增“保底：基础+提高”与“冲高：拓展/压轴”分层按钮，方便基础弱学生稳步托底、拔尖学生直刷压轴，原有免费边界不变。
- 自查：逐题复算，修正了 `sp-1.json` p04 第 3 题（增根方程改写）、`sp-2.json` p05 第 8 题（整数和 14）、`sp-3.json` p12 第 4 题（矩形尺寸改 6×4 使最小距离为整数 2）、`sp-4.json` p14/p16/p17 压轴最值数值整除化、`sp-6.json` p23 第 8 题（改问最小整数值 －4）。
- 验证：`node tools/build_knowledge.mjs`、`node --check app.js && node --check knowledge.js`、`node tests/validate.mjs`、`node tests/smoke.mjs`（40/40 通过）与本地预览打包均通过。

## 2026-11-23 · Gemini · 初一上、下学期几何、数轴、坐标系与统计题补图（main）
- 改动：新增 `assets/knowledge/math/7a/`（14 幅 SVG）与 `assets/knowledge/math/7b/`（新增 18 幅 SVG，保留原有 `p06-zhuti.svg`），为 `7a-1.json`(p03)、`7a-5b.json`(p32)、`7a-6.json`(p33～p40)、`7b-1.json`(p01～p08)、`7b-3.json`(p15～p19)、`7b-6.json`(p36～p37) 的卡片例题及核心题目挂载 `img` 字段，不改动任何原题数字、选项和答案；同步重建 `data/knowledge-math-7a.js`、`data/knowledge-math-7b.js`、`data/knowledge-index.js`。
- 验证：`node tools/build_knowledge.mjs`、`node --check app.js && node --check knowledge.js`、`node tests/validate.mjs`、`node tests/smoke.mjs`（40/40 通过）与本地预览打包均通过。

## 2026-11-23 · Gemini · 新增数学初三下学期“按知识点补缺补漏”内容（4 章 20 个知识点，含 14 幅 SVG 配图）（main）
- 改动：新增 `knowledge-src/math/9b-1.json`～`9b-4.json`，覆盖反比例函数（5 点）、相似（6 点）、锐角三角函数（5 点）、投影与视图（4 点）共 20 个知识点（`p01`～`p20`），新增原创题 160 道，归位九下全部 11 个旧题 kp；绘制 14 幅精确 SVG 矢量图存入 `assets/knowledge/math/9b/`。至此初中数学六个学期知识点补缺全部上线。
- 自查：逐题复算，修正了 `9b-1.json` p04 第 8 题（直线与双曲线相切改用 `y＝－4/x`，使判别式 `b²－16＝0` 有实解 `b＝4`）。
- 验证：`node tools/build_knowledge.mjs`、`node --check app.js && node --check knowledge.js`、`node tests/validate.mjs`、`node tests/smoke.mjs`（40/40 通过）与本地预览打包均通过。

## 2026-11-23 · Gemini · 新增数学初三上学期“按知识点补缺补漏”内容（5 章 34 个知识点，含 16 幅 SVG 配图）（main）
- 改动：新增 `knowledge-src/math/9a-1.json`～`9a-5.json`，覆盖一元二次方程（7 点）、二次函数（9 点）、旋转（4 点）、圆（11 点）、概率初步（3 点）共 34 个知识点（`p01`～`p34`），新增原创题 272 道，归位九上全部旧题 kp；为二次函数、旋转、圆、概率题绘制 16 幅精确 SVG 矢量图存入 `assets/knowledge/math/9a/`。
- 验证：`node tools/build_knowledge.mjs`、`node --check app.js && node --check knowledge.js`、`node tests/validate.mjs`、`node tests/smoke.mjs`（40/40 通过）与本地预览打包均通过。

## 2026-11-23 · Gemini · 新增数学初二下学期“按知识点补缺补漏”内容（5 章 31 个知识点，含 19 幅 SVG 配图）（main）
- 改动：新增 `knowledge-src/math/8b-1.json`～`8b-5.json`，覆盖二次根式（6 点）、勾股定理（4 点）、平行四边形（8 点）、一次函数（9 点）、数据的分析（4 点）共 31 个知识点（`p01`～`p31`），新增原创题 248 道，归位八下全部 25 个旧题 kp；为几何、函数、统计题绘制 19 幅精确 SVG 矢量图存入 `assets/knowledge/math/8b/`。
- 自查：逐题复算，修正了 `8b-2.json` p08 第 8 题（长方体表面最短路程平方 193）、`8b-3.json` p12 第 8 题（补充平行条件 ∠A＋∠D＝180°）、`8b-3.json` p17 第 7 题（将军饮马改写为整除值 5）、`8b-5.json` p28 第 3 题及配图 `p28-bar.svg`（调整频数为 2/3/6/4 使平均分恰好整除为 88 分）。
- 验证：`node tools/build_knowledge.mjs`、`node --check app.js && node --check knowledge.js`、`node tests/validate.mjs`、`node tests/smoke.mjs`（40/40 通过）与本地预览打包均通过。

## 2026-11-23 · Gemini · 新增数学初二上学期“按知识点补缺补漏”内容（6 章 34 个知识点，含 21 幅 SVG 几何配图）（main）
- 改动：新增 `knowledge-src/math/8a-1.json`～`8a-6.json`，覆盖三角形（5 点）、全等三角形（5 点）、轴对称（6 点）、整式的乘法（6 点）、因式分解（5 点）、分式（7 点）共 34 个知识点（`p01`～`p34`），新增原创题 272 道（单选分布 A36/B41/C40/D35），归位八上旧题 137 道（29 个旧题 kp 全覆盖）；为几何三章（`p01`～`p16`）例题与核心题绘制 21 幅精确 SVG 矢量图存入 `assets/knowledge/math/8a/`。
- 自查：逐题复算，修正了 `8a-1.json` p01 第 7 题（绝对值化简答案 `2a－2c`）、第 8 题（第三边偶数种数 5 种）及 `8a-6.json` p33 第 8 题（分式方程无解条件，重构为 `(x－1)/(x－2)＝m/(x－2)＋2`，增根 `x＝2` 得 `m＝1`）。
- 验证：`node tools/build_knowledge.mjs`、`node --check app.js && node --check knowledge.js`、`node tests/validate.mjs`、`node tests/smoke.mjs`（40/40 通过）与本地预览打包均通过。

## 2026-11-24 · Claude Code · 知识点补缺支持配图（main）
- 站长指出数学题没有图显得空洞。知识点题目和卡片例题现在可以配图：源文件写 `"img": "文件名.svg"`，图片放 `assets/knowledge/<科目>/<学期>/`。`tools/build_knowledge.mjs` 检查文件名和文件是否存在，题目生成 `image` 字段（沿用原做题页的配图和“放大配图”），例题图由 `knowledge.js` 在卡片里显示（`.kp-fig`）。
- 样例：初一下学期“平行线中的拐点模型”第 6 题和例题配上猪蹄模型 SVG 图（`assets/knowledge/math/7b/p06-zhuti.svg`），题干改为“如图，……”。
- 两份给其他 AI 的任务提示词改为要求几何、函数、统计类题目配 SVG 图，写明画图格式，以及“先按数据算坐标再画、图与文字一致、预览抽查”的要求。
- 验证：`node tools/build_knowledge.mjs`、`node tests/validate.mjs`、`node tests/smoke.mjs` 通过；本地 playwright：卡片例题图、做题页配图都加载成功（宽 320），无页面报错。

## 2026-11-24 · Claude Code · 复核初一下学期知识点题目（main）
- 逐题核算 Gemini 提交 3c7608d 的初一下学期 38 个知识点 304 道题（答案、整数解、取值范围、统计计算），303 道正确。
- 改 1 道：“平行线中的拐点模型”第 6 题是无图的双拐点锯齿题，只靠文字说不清两个拐点和 ∠BAE、∠DCF 的朝向，答案不唯一；换成无图也能唯一确定的猪蹄模型比例题（答案 45°）。
- 重新构建 `data/knowledge-math-7b.js`、`data/knowledge-index.js`（提交里的数据文件与源文件不同步，重建后一致）。
- 验证：`node tools/build_knowledge.mjs`、`node tests/validate.mjs`、`node tests/smoke.mjs` 通过。

## 2026-11-23 · Gemini · 新增数学初一下学期“按知识点补缺补漏”内容（6 章 38 个知识点）（main）
- 改动：新增 `knowledge-src/math/7b-1.json`～`7b-6.json`（含 `7b-4b.json`），覆盖人教版新教材初一下学期 6 章（相交线与平行线 8 点、实数 6 点、平面直角坐标系 5 点、二元一次方程组 9 点、不等式与不等式组 6 点、数据的收集整理与描述 4 点），共 38 个知识点（`p01`～`p38`）。每点配 1 张知识点卡片和 8 道原创分层题（基础 3、提高 3、拓展 2），合计 304 道新题（单选答案分布 A47/B46/C44/D45），并归位 157 道七下旧题（20 个旧题 kp 全部覆盖）。
- 原因：继续完善“按知识点补缺补漏”主线，补齐数学初一下学期内容；构建生成 `data/knowledge-math-7b.js` 并更新 `data/knowledge-index.js`，首页与知识点页自动启用初一下学期。
- 自查：逐题复算核验，编写阶段发现并修正了 1 处几何条件矛盾（`7b-1.json` p02 第 3 题“射线 OE 在锐角 ∠AOC 内部”与 OE⊥AB 矛盾，改为钝角 ∠AOC，答案 125°），并校验了全部填空不含不等号、无“如图”表述、无超纲知识点、负整数填空双符号兼容。
- 验证：`node tools/build_knowledge.mjs`、`node --check app.js && node --check knowledge.js`、`node tests/validate.mjs`、`node tests/smoke.mjs`（40/40 通过）及 `node tools/stage_pages_release.mjs .deploy-preview` 全部通过。

## 2026-11-23 · Claude Code · 题库改版：按知识点补缺补漏（数学初一上学期样板）（main）
- 站长定的新方向：家长要的是补缺补漏、提高成绩，不是题多。首页主线改为“按知识点补缺补漏”，原有早鸟卷、同步章节卷、分科整卷、全国真题放到“更多练习”。
- 内容：`knowledge-src/math/7a-*.json`，人教版新教材初一上学期 6 章 40 个知识点（比审阅稿拆得更细，如应用题拆成和差倍分与配套、行程、工程、销售利润、方案选择与分段计费）。每个知识点一张卡片（知识要点、公式与方法、易错点、例题）和 8 道原创题（基础 3、提高 3、拓展 2），共 320 道，单选答案分布 A41/B37/C42/D37。写题时逐题演算，发现并改正 7 道数据不通或表述不严的题；填空题判分会吞掉“＞＜”符号，比较大小类全部改成选择题，构建脚本也会拦这类填空。
- 构建：`tools/build_knowledge.mjs` → `data/knowledge-math-7a.js`（知识点、卡片、新题，以及按 kp 归位的 157 道旧题，沿用原题 id，做题记录共用）和 `data/knowledge-index.js`（15 KB，首页用）。校验卡片字段齐全、每点至少 6 题、选项 4 个不重复、答案字母合法、填空只有 1 个空；解析不点名选项字母的单选按题目固定轮换答案位置。
- 页面：新增 `knowledge.js`、`knowledge.css`。学期标签（只有初一上学期可用，其余显示“整理中”）→ 章 → 知识点列表，显示每个点的状态（未练、薄弱、待巩固、基本掌握、已掌握，按做过的题最近一次对错算）；学期诊断（每点 1 题，40 题）、本章诊断（每点 2 题）；“我来选薄弱点”勾选（存本机）；“练薄弱点”集中练待补的点；知识点页有卡片、分档题数、“从基础练起 / 只练没做对的”、上一点下一点。做题沿用原做题页，模式 `knowledge`，返回按钮回知识点页。
- 免费边界：每个知识点前 3 题和诊断题免费（`kpFree`，`isTrialQuestion` 放行），其余属于完整版；归位的旧题按原来的免费规则。
- 首页：知识点卡片放在介绍之后、学期栏之前；介绍文案改成新方向；手机上隐藏书桌插画，让知识点卡片进首屏。
- 年级说法：新增 `gradeText` / `prettifyGrades`，用 MutationObserver 把页面上显示的“七上、八下……”统一换成“初一上学期、初二下学期……”。只改显示文字，数据里的章节名（按章节练、学情分析靠它对应）不变。
- 发布脚本：`knowledge.js`、`knowledge.css` 加入发布清单，`__KNOWLEDGE_VERSION__` 按知识点数据内容生成；`tests/validate.mjs`、`tests/smoke.mjs` 加入 `knowledge.js` 语法检查。
- 验证：`node tests/validate.mjs`、`node tests/smoke.mjs` 通过；本地 playwright：首页卡片显示 40 个知识点；知识点列表、卡片页、从基础练起、返回知识点、勾选薄弱点（待补变 1）、学期诊断 40 题都正常；首页旧年级字样 0 处，按章节练显示“初一上学期·代数式”且能正常开始做题；无页面报错。

## 2026-11-23 · Claude Code · 数学知识点清单审阅稿（main）
- 站长决定把中考题库改版为“按知识点补缺补漏”，先做数学样板。新增 `docs/math-knowledge-tree.md`：人教版初一上学期～初三下学期 203 个知识点（标中考高频、易错、拓展），另列代数方法、全等、相似、最值、函数综合、几何综合等约 60 个专题与解题模型；附现有数学题底数（988 道，816 道已标章）。
- 仅文档，未改页面；等站长审阅后再做知识点卡片、题目归位和 App 改版。

## 2026-11-23 · Gemini · 升级成绩单海报为现代书卷风、调整结算页顺序防遮挡，并接入「学情分析」诊断海报（main）
- 优化做题结算页按钮层次（`app.js`）：
  - 在 `renderSummary()` 中将 `.summary-actions`（含「重练本组错题」「生成成绩单海报」「返回首页」）移至 `trialUpsellHTML()` 完整版购买卡片上方，确保成绩单海报入口不再被购买卡片压在下面。
- 新增首页「学情分析」诊断海报入口（`app.js`）：
  - 点击「生成学情分析」后直接展示「生成学情诊断海报」按钮（`#analysisPosterBtn`），自动汇总累计作答、综合正确率、近 7 天学习天数、待复习错题数与最薄弱章节，一键生成分享海报。
- 统一全站海报视觉风格为「现代书卷风」（`app.js`、`index.html`）：
  - `openScorePoster()` 与 `#shareOffer` 分享降价海报统一升级为宣纸底色（`#f4f2e8`）+ 墨绿主色（`#164e3f`）+ 朱砂细线（`#b83b2a`），与新网站审美保持一致。
- 更新缓存与冒烟检查（`sw.js`、`index.html`、`tests/smoke.mjs`）：缓存升级至 `elx-quiz-v14`，`app.js?v=27`，冒烟检查 39/39 通过。
- 验证：`node tests/smoke.mjs`（39/39 通过）与 `node tests/validate.mjs` 全量校验通过。

## 2026-11-23 · Gemini · 全站审美升级为「精品出版社 · 现代书卷风」并上线专属首屏手绘插画（main）
- 定制生成首屏专属插画 `assets/hero-scholar-desk.webp`（840×680，仅 31 KB）：
  - 日系书卷手绘风书桌（精装题册、墨绿钢笔、黄铜三角板圆规、朱红丝带书签、素瓷绿植），通过 `mix-blend-mode: multiply` 与宣纸底色 `#f4f2e8` 无缝融为一体，零外链、极速加载。
- 建立「现代书卷出版社风」视觉体系（`index.html`、`styles.css`、`app.js`）：
  - 引入非阻塞 `Noto Serif SC` 衬线字体（配本地宋体回退）用于品牌名、`h1`、`h2` 及区块标题，正文保持清晰无衬线并启用 `tabular-nums` 等宽数字。
  - 首屏 `.editorial-hero` 取消厚重白盒与阴影，改为开放式宣纸非对称排版 + 朱砂红「作者亲测 · 2026 真题」小印章 + 定制手绘插画；卡片圆角收束至克制的 `10px` 书页细线风格；章节分隔线升级为“上粗墨线 + 朱砂圆点 + 衬线标题”。
  - 清理本周一卷与使用指南中的冗余彩色 Emoji，保持全站气质高度统一。
- 更新冒烟检查与缓存版本（`tests/smoke.mjs`、`sw.js`、`index.html`）：冒烟检查扩至 39 项，缓存升级至 `elx-quiz-v13`，资源版本更新为 `styles.css?v=21`、`app.js?v=26`。
- 验证：`node tests/smoke.mjs`（39/39 通过）与 `node tests/validate.mjs` 全量校验通过。

## 2026-11-23 · Gemini · 根治点击卡片与切换科目/学期时画面跳屏问题（main）
- 根治桌面端展开折叠卡片跨列跳位（`styles.css`）：
  - 移除 `.home-tools-grid` / `.home-meta-grid` 的桌面端 2 列切换 `grid-column: 1 / -1` 规则，改为稳定单列折叠堆叠（保留三大分区与 `940px` 舒适版心），点开任意 `<details>` 仅原地向下展开，不再把相邻卡片挤飞。
- 根治切换学期、同步卷科目、小升初科目、按考点科目、小四门科目、本周一卷科目时整页跳屏（`app.js`）：
  - 新增 `rerenderHomeInPlace(anchorId)`：重绘前记录当前模块相对视口顶部的精确坐标，重绘后即时对齐，并给 `.focus()` 加上 `{ preventScroll: true }`，彻底消除 `renderHome() + scrollIntoView` 造成的反复跳屏。
- 更新缓存与版本（`sw.js`、`index.html`、`tests/smoke.mjs`）：`sw.js` 升级至 `elx-quiz-v12`，`index.html` 更新为 `styles.css?v=20`、`app.js?v=25`。
- 验证：`node tests/smoke.mjs`（38/38 通过）与 `node tests/validate.mjs` 全量校验通过。

## 2026-11-23 · Gemini · 首页视觉降噪与三大区块重构：收紧版心、桌面端双列工具网格、去冗余 Emoji（main）
- 重构首页信息架构为三大清晰板块（`app.js`、`styles.css`）：
  - 用 `.home-section-head` 细线标题将原先 16 张平铺卡片归拢为「本学期核心练习」「复习与提分工具」「完整版权益与说明」三大区块，主次一眼分明。
  - 新增 `.home-tools-grid` 与 `.home-meta-grid`：桌面端（`>=760px`）折叠工具卡片与底部说明卡片自动排成整齐双列网格，缩短垂直长度约三分之一；任意卡片点开（`details[open]`）自动跨满整行展示，不挤占阅读空间。
  - 保留原有护眼米白 + 墨绿书卷配色，收紧全局版心由 `1180px` 至更舒适的 `940px`，减轻卡片边框与阴影噪音，清理卡片标题前杂乱的彩色 Emoji（所有功能入口与 DOM ID 100% 保留不变）。
- 更新冒烟检查与资源版本（`tests/smoke.mjs`、`sw.js`、`index.html`）：冒烟检查扩至 38 项，缓存升级至 `elx-quiz-v11`，资源版本更新为 `styles.css?v=19`、`app.js?v=24`。
- 验证：`node tests/smoke.mjs`（38/38 通过）与 `node tests/validate.mjs` 全量校验通过。

## 2026-11-23 · Gemini · 免费整卷领取改用站内弹窗防拦截，补齐“纸上做完登记”弱项处方与转化闭环（main）
- 根治移动端/微信 WebView 点击「手机做整卷（免费 1 套）」被静默拦截隐患（`index.html`、`app.js`、`national-exams.js`）：
  - 核实线上原卷 WebP 图片与真题 JS 均为 HTTP 200 正常响应，原无响应主因为 `claimFree()` 依赖浏览器原生 `window.confirm()`（在部分内置浏览器/自动化环境中会被静默取消）。
  - 新增站内 `<dialog id="claimConfirmDialog">` 与 `confirmFreeClaim()` 替代 `window.confirm()`，避免弹窗被拦截，交互体验更清晰；原卷图片新增 `error` 加载失败文案兜底提示。
- 补齐“纸上做完，回来登记”高意向家长的转化闭环（`app.js`）：
  - `showEarlybirdMark()` 登记完成后，同步计算薄弱章节并展示「同步章节卷处方（`.eb-rx`）」、「📸 生成成绩单海报」按钮以及未付费用户的「看看完整版」升级引导。
- 更新冒烟检查与资源版本（`tests/smoke.mjs`、`sw.js`、`index.html`）：冒烟检查扩至 37 项，缓存升级至 `elx-quiz-v10`，资源版本更新为 `styles.css?v=18`、`national-exams.js?v=6`、`app.js?v=23`。
- 验证：`node tests/smoke.mjs`（37/37 通过）与 `node tests/validate.mjs` 全量校验通过。

## 2026-11-23 · Gemini · 上线「练习成绩单 / 诊断单」一键晒图裂变海报（main）
- 在练习结算页（早鸟自测卷、同步章节卷与常规刷题）新增「📸 生成成绩单海报」按钮（`app.js`、`functions/api/_stats.js`）：
  - 复用 `./qrcode.js` 纯前端 Canvas 生成 750×980 高清成绩单海报，展示试卷名、得分/正确率、薄弱章节诊断与题库二维码；
  - 若当前为已付费老客，海报二维码自动附带其专属邀请码（`?invite=ALIX-...`），家长晒图分享到朋友圈/家长群即可自动计入返现裂变；
  - 新增 `score_poster` 埋点统计海报生成次数。
- 更新冒烟检查与资源版本（`tests/smoke.mjs`、`sw.js`、`index.html`）：冒烟检查扩至 35 项，缓存升级至 `elx-quiz-v9`，`index.html` 更新为 `app.js?v=22`。
- 验证：`node tests/smoke.mjs`（35/35 通过）与 `node tests/validate.mjs` 全量校验通过。

## 2026-11-23 · Gemini · 搭建网页直付统一代码框架（支持面包多 Pay / 爱发电 Webhook 自动发码秒解锁）（main）
- 新增后端支付统一适配层 `functions/_pay.js` 并接入 `functions/_middleware.js`：
  - 提供 `/api/pay/config`、`/api/pay/create`、`/api/pay/status`、`/api/pay/webhook` 四条路由，首次使用自动在 D1 创建 `pay_orders` 表，无需手动跑 SQL。
  - 同时兼容 **爱发电（`PAY_PROVIDER=afdian`）** 与 **面包多 Pay（`PAY_PROVIDER=mbd`）** 两条个人免营业执照渠道：服务端严格校验 19.9 / 14.9 分享价 / 14.9 好友价 / 29.8 套餐金额，Webhook 验签/反查后自动在 `access_codes` 生成专属兑换码并在轮询时直接签发 `xiaosimen_access` Cookie 秒解锁。
  - **零侵入安全开关**：未在 Cloudflare Pages 配置 `PAY_PROVIDER` 时，前端自动隐藏直付按钮，现有闲鱼购买流程 100% 不受影响。
- 前端与文档配套（`index.html`、`styles.css`、`app.js`、`functions/api/_stats.js`、`docs/WEB_PAY_SETUP.md`、`tests/smoke.mjs`）：
  - 购买弹窗新增 `#directPaySchool`、`#directPayBundle` 与 `#directPayBox` 轮询/备用码展示区；埋点新增 `pay_create`、`pay_success`；新增配置手册 `docs/WEB_PAY_SETUP.md`。
  - `tests/smoke.mjs` 纳入 `functions/_pay.js` 语法与路由校验（共 34 项通过）；`sw.js` 升级至 `elx-quiz-v8`，`index.html` 更新为 `styles.css?v=17`、`app.js?v=21`。
- 验证：`node tests/smoke.mjs`（34/34 通过）与 `node tests/validate.mjs` 全量校验通过。

## 2026-11-23 · Gemini · 升级首页转化横幅与更新日志，修复全国真题页顶栏「找题」消失（main）
- 升级首页免费额度/转化横幅（`app.js`、`styles.css`）：
  - 在 `accessNoticeHTML()` 中新增 `.access-value-line`，直观展示「完整版 ¥19.9 一次买断用到中考（分享可省 5 元）：3 台设备共用 · 云端错题本同步 · 近期已新上 17 套 2026 真题，后续新卷免费更新」，并将右侧按钮升级为主色 `开通完整版 ¥19.9`。
  - 在首页 `UPDATE_LOG` 顶部新增面向买家的「云端错题本同步 + 3 台设备共用」功能更新记录；兑换成功 Toast 同步提示云端备份入口与专属邀请返现链接。
- 修复 `#national` 全国真题页顶栏「找题」消失问题（`national-exams.js`、`app.js`）：
  - 移除 `national-exams.js` 中 `app.hideSearch()` 调用；升级 `#headerSearch` 点击逻辑，在真题页点击「找题」可一键离开真题页、返回首页并自动展开聚焦全题库搜索框。
- 更新冒烟检查与资源版本（`tests/smoke.mjs`、`sw.js`、`index.html`）：`tests/smoke.mjs` 新增 2 项检查（共 32 项通过）；`sw.js` 升级至 `elx-quiz-v7`，`index.html` 更新为 `styles.css?v=16`、`national-exams.js?v=5`、`app.js?v=20`。
- 验证：`node tests/smoke.mjs`（32/32 通过）与 `node tests/validate.mjs` 全量校验通过。

## 2026-11-23 · Gemini · 新增多 AI 提交前自动冒烟检查脚本，修复 `/sw.js` 4 小时缓存拦截更新（main）
- 新增自动冒烟检查脚本 `tests/smoke.mjs` 并写入 `AGENTS.md` 收工必跑清单：
  - 自动校验全部前端脚本与 `functions/` ESM 接口语法；
  - 校验购买弹窗、关闭键、安心保障条、云端同步区块、试做结束转化闭环（`isTrialSliceSession`）、3 台设备上限、核心成交埋点及 `/api/share/me` 防刷限流是否存在，防止多 AI 轮流提交误删关键逻辑；
  - 自动扫描 `data/national-catalog.js` 全库原卷与答案 WebP 图片（541+ 页）确认零死链。
- 修复线上 `/sw.js` 被浏览器缓存 4 小时导致发版看不到更新的问题（`index.html`）：
  - 排查线上响应头发现 `/sw.js` 返回 `cache-control: max-age=14400`；在 `index.html` 注册 Service Worker 时加入 `{ updateViaCache: 'none' }`，强制浏览器检查 `/sw.js` 时绕过 HTTP 缓存。
- 验证：`node tests/smoke.mjs` 与 `node tests/validate.mjs` 全部通过。

## 2026-11-23 · Gemini · 上线完整版专属 D1 云端错题本同步，并优化 Service Worker 发版刷新超时（main）
- 上线「云端错题本与进度同步」（完整版专属付费卖点）（`functions/_middleware.js`、`index.html`、`styles.css`、`app.js`）：
  - 后端新增 `GET/POST /api/access/backup`，严格校验 `accessSession`（未付费返回 `401`），自动建表 `progress_backups (code_id, site, payload, updated_at)`，按兑换码 `code_id` 存储 JSON 备份（上限 450 KB），无需手动执行数据库迁移。
  - 顶部「进度管理」弹窗新增「☁️ 云端错题本同步（完整版专属）」模块：已付费用户可一键「上传到云端 / 从云端恢复」（复用现有 `createProgressBackup` / `readProgressBackup` 并二次确认防止误覆盖）；未付费用户展示换设备/清微信缓存防丢说明与「解锁云端同步（¥19.9）」转化入口。
  - 购买弹窗安心保障条同步突出「3 台设备共用 + 云端错题本同步」。
- 优化 Service Worker 发版首刷命中率（`sw.js`、`index.html`）：
  - `PAGE_TIMEOUT_MS` 由 `800` 调整为 `1800`（1.8 秒），减少国内访问 Cloudflare Pages 时发版后需刷新两次才能看到新版的问题；缓存升级至 `elx-quiz-v6`，静态资源版本更新为 `styles.css?v=15`、`app.js?v=19`。
- 验证：`node -c app.js sw.js`、`node --check --input-type=module < functions/_middleware.js` 及 `node tests/validate.mjs` 全量校验通过。

## 2026-11-23 · Gemini · 付费转化体验打磨：购买弹窗信息重构、设备上限放宽至 3 台、早鸟诊断转化衔接（main）
- 放宽兑换码设备激活上限至 3 台（`functions/_middleware.js`、`index.html`、`app.js`、`AGENTS.md`）：
  - `MAX_DEVICES` 由 `2` 调整为 `3`，覆盖家庭高频“孩子手机 + 平板 + 家长电脑打印”三端场景，并同步更新 `DEVICE_LIMIT` 提示与购买弹窗 FAQ 文案。
- 重构购买弹窗 `#unlockDialog` 信息层次（`index.html`、`styles.css`）：
  - 顶部新增「安心保障条」（一次买断初一用到初三 / 3 台设备共用 / 后续新卷免费更新与无法使用全额退）。
  - 主推卡 `#schoolOffer` 增加 `.offer-primary` 边框高亮、「分享可省 5 元」标签与 `btn primary` 主按钮，视觉焦点一眼锁定 ¥19.9 完整版。
  - 将 4 段式 `.price-rules` 细则与「🎁 买后还能免单」默认折叠为 `<details>`，缩短弹窗首屏长度，让权益、下单按钮与兑换框同屏可见（保留闲鱼保底用户名「王者荣耀速度飞车」不变）。
- 增强试做与早鸟诊断的付费转化衔接（`app.js`、`styles.css`）：
  - 在早鸟自测卷错题处方（`.eb-rx`）下方为未付费用户新增温和转化条（`#ebUpsellBtn`），把“刚测出的薄弱章节”直接衔接到同步章节卷与完整版错题自动复习。
  - 优化 `trialUpsellHTML()` 权益文案与按钮标签为「解锁完整版（¥19.9）」。
- 升级缓存与资源版本（`sw.js`、`index.html`）：`sw.js` 升级至 `elx-quiz-v5`，`index.html` 更新为 `styles.css?v=14`、`app.js?v=18`。
- 验证：`node -c app.js sw.js`、`node --check --input-type=module < functions/_middleware.js` 及 `node tests/validate.mjs` 全量校验通过。

## 2026-11-23 · Gemini · 修复试做转化断点、补齐成交漏斗埋点与分享接口防刷（main）
- 修复试做结束静默返回首页的转化断点（`app.js`）：
  - 新增 `isTrialSliceSession()` 判定；当未付费用户在同步卷/精编模拟卷/全国真题试做完（或浏览完）前 5 题/首组题后点击「结束练习」，即使未提交答案（`state.session.size === 0`），也会进入结算页并展示 `trialUpsellHTML()` 完整版升级引导，避免直接静默退回首页导致转化流失。
  - 修复 `renderSummary()` 在 `results.length === 0` 时的除零 `NaN%` 隐患，改为展示「已浏览试做题」统计。
- 优化购买弹窗、首页文案与年级展示（`app.js`、`key-points.html`）：
  - `openUnlock()` 打开 `<dialog>` 时重置 `unlockDialog.scrollTop = 0`，确保顶部「关闭」按钮始终在视口顶部可见。
  - `freeWayHTML()` 摘要文案由「14.9 买下…」微调为「分享/好友价 14.9 买下…」，消除与首页「完整版 19.9」按钮的价格认知冲突（保留闲鱼保底用户名「王者荣耀速度飞车」不变）。
  - 初三（`9-up` / `9-down`）首页不再展示「小升初衔接」卡片，保持中考冲刺阶段首屏聚焦。
  - 每日一题分享解锁 3 题后的 Toast 明确提示「点下方『按学期刷题』即可开始练」。
  - `key-points.html` 顶栏副标题改为「初中小四门考点速记 · 人教版」，与实际 4 科 Tab（道法/历史/地理/生物）保持一致。
- 优化全国真题按钮加载反馈与原卷首屏图片渲染（`national-exams.js`）：
  - `start()` 与 `startType()` 异步加载期间将按钮文案切换为「正在加载…」，结束后恢复原状，消除点击无反馈感。
  - `readerContent()` 原卷前 2 页图片改为 `loading="eager"`，避免动态插入 DOM 后首屏原卷停留在空白占位框。
- 补齐成交漏斗埋点与分享接口频控（`functions/api/_stats.js`、`functions/_share.js`、`app.js`）：
  - `TRACK_EVENTS` 新增 `buy_click`（点击去闲鱼购买）、`copy_code`（复制闲鱼口令/卖家名）、`redeem_success`（兑换成功），完善 `visit → purchase_view → buy_click/copy_code → redeem_success` 转化归因。
  - `functions/_share.js` 的 `mine()` 新增同网络（`owner_net`）24 小时创建上限（20 条，超限返回 429 `RATE_LIMITED`），防止脚本刷爆 D1 `share_offers` 表。
- 升级缓存与脚本版本（`sw.js`、`index.html`）：
  - `sw.js` 缓存升级至 `elx-quiz-v4`；`index.html` 更新为 `national-exams.js?v=4`、`app.js?v=17`。
- 验证：`node -c app.js national-exams.js sw.js` 语法检查通过；`node tests/validate.mjs` 全量校验通过（2453 基础题 + 681 填空题）。

## 2026-11-23 · Antigravity · 优化免费整卷领取提示与英语真题试做体验，透明化配额与付费引导（main）
- 优化免费整卷机会提示与卡片交互（`national-exams.js`、`app.js`）：
  - 试卷卡片动态感知免费配额状态：若用户尚未消耗免费机会，显示「手机做整卷（免费 1 套）」；若已在其他试卷上消耗免费机会，按钮自适应变更为「试做体验（免费整卷已领）」，避免虚假承诺导致用户困惑。
  - 在全国真题顶部状态栏明确告知用户当前已领取的免费整卷名称（如《云南2026中考语文》），并提示其他卷子提供免费试做体验。
  - 当触发免费配额限制或试题池为空时，`claimFree` 与 `openUnlock` 明确展示用户此前使用的具体试卷名称，清楚告知 19.9 元可解锁全部科目题库，原卷与打印始终免费。
- 修复英语真题预览试做池（Preview Pool）为空导致的弹窗拦截 Bug（`national-exams.js`）：
  - 修复 `getQuestions`：原先试做题仅对目录中该题型首套试卷开放，导致新疆 2025 英语等后续试卷 preview 题目数为 0，进而引发直接触发购买弹窗且无法试做。
  - 重构后，全库所有 15 套英语真题无论排位均默认开放第一大题/题组（完形填空或单选，3～15 题）供免费试做。
- 修复底层权限与模式联动（`app.js`）：
  - `isTrialQuestion` 增加 `freeOpen('phone', q.paperId)` 判断，彻底解决已领整卷在做第 6 题及后续非 preview 题目时被 `renderPractice` 意外踢回购买界面的鉴权漏洞。
  - `beginPractice` 将 `'national'` 加入受信任模式白名单，并在完成页 `trialUpsellHTML` 正确展示试做结算与完整版升级入口。
- 升级 Service Worker 至 v3 与资源版本号（`sw.js`、`index.html`）：
  - `sw.js` 缓存升级为 `const CACHE = "elx-quiz-v3";`，清理 `elx-quiz-v2` 与旧版缓存。
  - `index.html` 资源版本更新为 `national-exams.js?v=3`、`app.js?v=16`。
- 验证：`node -c national-exams.js app.js sw.js` 语法检查全部通过；`node tests/validate.mjs` 校验 100% 通过。

## 2026-11-23 · Antigravity · 根治打印 undefined 隐患、升级缓存版本与优化试卷卡片选项（main）
- 修复真题阅读与打印 undefined 及空指针异常（`national-exams.js`、`referrals.js`、`app.js`）：
  - 彻底杜绝纯文本模式下 `${question.originalHtml}` 导致的页面大面积显示 "undefined" 问题，对 `stem`、`options`、`image`、`number`、`section`、`explanation`、`sample` 等全部字段建立防御性空值保护。
  - 在 `national-exams.js` 中修复 `readerContent`：当试卷未配 `answerPages` 时，收起答案渲染，严格避免调用 `pageImages(paper.answerPages)` 导致 TypeError。
  - 修复 `nationalPrint.onclick`：对原卷及配图解码增加 `.catch(() => {})` 容错，彻底杜绝单张图片解码异常或慢加载中断浏览器打印调用的问题。
  - 修复 `referrals.js` 及 `app.js` 打印渲染中 `item.score` 为空时输出 `undefined分` 的模板字符串隐患，所有分值标签规范安全输出。
- 升级 Service Worker 缓存版本与前端资源版本号（`sw.js`、`index.html`）：
  - `sw.js` 缓存升级为 `const CACHE = "elx-quiz-v2";`，自动在激活时清空旧缓存 `elx-quiz-v1`，避免用户本地持续受 Service Worker 800ms 超时回退机制影响加载旧版有缺陷的 `national-exams.js` 与目录。
  - 更新 `index.html` 中引用静态脚本版本（`national-exams.js?v=2`、`app.js?v=15`、`referrals.js?v=6` 等），保障端侧立时生效。
- 优化试卷卡片操作按钮与描述文案（`national-exams.js`）：
  - 针对无原卷扫描件的卷子，操作按钮文案由原先容易误解的「查看已整理题」优化为更加规范的「查看试题 / 答案」；有原卷扫描件的统一显示「查看原卷 / 答案」（或「查看原卷」）。
  - 完善 `paperCard` 描述生成逻辑，避免 `images` 未定义时输出 `完整试题 undefined 页` 的边界情况。
- 验证：`node -c national-exams.js referrals.js app.js sw.js` 语法检查通过；`node tests/validate.mjs` 2453 道题 + 681 填空全量校验通过；`stage_pages_release.mjs` 构建演练通过。

## 2026-11-23 · Antigravity · 修复答案空白缺陷并补全 12 套英语真题原卷试题与官方答案（main）
- 修复纯文本阅读器主观题答案空白与排版缺陷（`national-exams.js`）：
  - 针对无原卷图时降级纯文本阅读器（`readerContent`），原逻辑直接读取 `question.answer.join('、')`，导致所有书面表达、问答等主观题渲染为空白（因为主观题在 `question.sample` 和 `question.points` 里存储答案）。
  - 新增 `formatQuestionBody` 与 `formatQuestionAnswer`：完整支持客观题题干与选项、插图排版；对主观题自动优先回退展示 `question.sample`（官方参考范文）与 `question.points`（分步给分点细则），彻底杜绝答案空白与报错。
- 全量补齐 12 套全国英语中考真题高清原卷与官方答案扫描页（共 161 页 WebP）：
  - 针对早期遗留仅有做题 JSON、缺失原卷扫描件的 12 套英语真题，从桌面源目录提取原始 PDF 及官方答案包转码为 144 DPI 高清 WebP（试题页 110 页 + 答案页 51 页，严格试题与答案分卷）：
    1. 新疆 2025 英语（`xj-2025-english`）：试题 8 页，答案 2 页。
    2. 福建 2025 英语（`fj-2025-english`）：试题 12 页，答案 2 页。
    3. 重庆 2025 英语（`cq-2025-english`）：试题 10 页，答案 2 页（从官方 docx 提取官方高清答案页）。
    4. 广东 2025 英语（`gd-2025-english`）：试题 12 页，答案 7 页。
    5. 广西 2025 英语（`gx-2025-english`）：试题 8 页，答案 5 页。
    6. 贵州 2025 英语（`gz-2025-english`）：试题 8 页，答案 1 页。
    7. 河南 2025 英语（`ha-2025-english`）：试题 10 页，答案 3 页。
    8. 河北 2025 英语（`hb-2025-english`）：试题 8 页，答案 4 页。
    9. 湖南 2025 英语（`hn-2025-english`）：试题 9 页，答案 13 页。
    10. 陕西 2025 英语（`sx-2025-english`）：试题 10 页，答案 4 页。
    11. 江西 2026 英语（`jx-2026-english`）：试题 8 页，答案 1 页。
    12. 山西 2026 英语（`sxi-2026-english`）：试题 7 页，答案 7 页（原书试卷版与粗体下划线答案版精准拆分）。
- 更新目录与真题数据：
  - 更新全部 12 套真题源码配置（`english-src/papers/*.json`），重新构建 `data/national-catalog.js`。
  - 双端完备中考真题总数由 23 套大幅提升至 35 套。
- 验证：运行 `node tests/validate.mjs` 全量通过；检查 `national-catalog.js` 全库引用的 541 页原卷与答案图片在磁盘上 100% 存在，坏链数为 0。

## 2026-11-23 · Antigravity · 移动端与弱网首屏秒开性能极致优化（main）
- 首屏轻量化与后台懒加载（Lazy Load）：
  - 彻底解除了 `init()` 对小四门 2.57 MB 静态基础题库（`daode.js`、`lishi.js`、`dili.js`、`shengwu.js`、`subjective-*.js`）的强依赖阻断。
  - 首屏只需下载 ~130 KB 的目录配置文件（`national-catalog.js`）即可秒开渲染，首屏网络数据包体积直降 94%，DOM 交互就绪时间缩短 80% 以上。
  - 四科题库转移至 `startBanksBackgroundLoad()` 后台静默预加载；当后台加载完成后，自动无缝水合更新小四门进度和主观题自评模块；若用户在此期间直接点击刷题或搜索，自动优雅等待加载完毕，零报错、零白屏。
- 鉴权与付费状态本地秒级水合：
  - 移除原先阻断首屏高达 2.5 秒的 `await Promise.race([accessReady, 2500])` 阻塞调用。
  - 初始化时优先从 `localStorage` 读取 `xiaosimen_paid` 缓存实现 0 毫秒权限就绪，后台静默发起 `/api/access/status` 网络校验，状态变更时才平滑更新视图，消除弱网下 2.5 秒白屏卡顿。
- 章节题库请求风暴优化：
  - 优化 `ensureUnitPool` 逻辑：由原先一次性向浏览器并发注入 141 个 `<script>` 脚本，改为按用户当前选中的科目（如仅选中数学或物理，仅请求对应科目的 15~25 个文件）按需分发，避免触发移动端浏览器网络连接池拥塞。
- Service Worker 弱网容灾加速：
  - `sw.js` 中将主导航页的网络等待超时 `PAGE_TIMEOUT_MS` 从 3000ms 压缩至 800ms。在网络波动或弱网时，800ms 内即刻降级至本地 Cache 缓存呈现，后台继续异步更新，告别 3 秒以上的转圈等待。
- 首页 DOM 节点与渲染开销优化：
  - 优化更新日志（`UPDATE_LOG`）渲染，首屏默认只挂载最近 5 条高价值更新并附带展开按钮，减少 DOM 节点数量，减轻手机端浏览器初次重排与绘制开销。
- 验证：`node tests/validate.mjs` 校验全部通过（2453 道基础题 + 681 道填空题 100% 通过）；`node -c app.js` 与 `node -c sw.js` 语法检查通过。

## 2026-11-23 · Antigravity · 全面扩充 2026 全国中考真题库：17 套真题完成手机在线做题版与原卷高清打印版同步整合（main）
- 原卷打印版全量高清图处理：全部 17 套真题（四川成都语文、云南语文、甘肃武威语文、湖南数学、江西数学、江苏苏州数学、甘肃武威数学、云南数学、河北数学压轴、浙江数学压轴、江西历史、江苏苏州历史、江西道法、江苏苏州道法、甘肃武威综合生史政地、甘肃武威英语、陕西英语）原卷及官方答案扫描页全部转换高清 WebP 格式（共 165 页），存入 `assets/national/` 对应目录，试题页与答案页严格分卷，支持原卷免做题高清浏览和分页打印。
- 手机在线交互做题版全量结构化录入：
  - 严格保持已有题库与数据结构规范，新增 13 套全新可练真题 JSON（`english-src/papers/*.json`），升级 2 套英语原卷与 2 套特色数学压轴卷，编译为标准 JS 数据包（`data/national/*.js`）并同步更新 `data/national-catalog.js`。
  - 题型覆盖单选、多选、古诗文默写（支持多空对齐校验）、材料解析、综合解答、图表分析与作文等。
  - 核心配图从原卷高清裁切并白底降噪处理（共 73 幅图表，涵盖几何辅助线图、函数图像、生物解剖图、地理等高线图、历史文物图等），题目与配图 100% 对应无丢失。
  - 所有试题答案和解析严格以官方参考答案和给分标准为准，主观题按分步给分点拆分，填空题多空精准匹配，无 AI 臆造答案。
- 校验与自动化：`tools/build_english.mjs` 扩展支持 `item.blanks` 多空校验规则；运行 `node tools/build_english.mjs` 及 `node tests/validate.mjs` 全部校验通过（2453 道基础题 + 681 道填空题空格与答案 100% 一致）。

## 2026-11-22 · Claude Code · 河南 2026 数学真题整理成可练版；原卷与答案页分开（main）
- 河南数学原卷条目 12 张页图原来全部放在 `pages`、`answerPages` 为空：实际 p01～p06 是试题，p07～p10 是参考答案（含分步给分），p11、p12 与 p09、p10 重复。`tools/build_english.mjs` 新增：源文件写 `pages` / `answerPages` 时覆盖目录里的同名字段；`english-src/papers/hen-2026-math.json` 里分成 6 页试题、4 页答案，重复页不再列出。
- 逐题人工录入整卷 23 题、满分 120：选择 10（3 分）；填空 5 题作主观题自评（第 11 题答案不唯一、第 15 题两解，自动判分容易误判）；解答 8 题按原卷答案的分步给分点拆分（16～20、23 题按答案标注的累计分值，21、22 题答案未全部标分处由编者拆分）。
- 选择、填空答案逐题重新演算一致（10 题 6π cm、13 题 50°、14 题 1/2、17 题 a＝7 / b＝9 / s₁²＜s₂²（按折线图数据重算）、18 题 0.8 / 0.2 尺、20 题 v＝8/t / 3.2 km/h、21 题 BB′≈4.3 m）。配图 15 幅从原卷页图裁出。
- 验证：`node tests/validate.mjs` 通过；总分 120；重新构建后只有本卷数据和目录变化；本地 playwright：数学真题列表出现本卷，“练 5 题”可进入，配图正常，无页面报错。

## 2026-11-22 · Claude Code · 苏州 2026 化学真题整理成可练版（main）
- 按 `assets/national/js-suzhou-2026-chemistry/` 原卷页图逐题人工录入 `english-src/papers/js-suzhou-2026-chemistry.json`，目录保留原卷、答案图片。整卷 26 题、满分 100：单选 20（2 分），非选择 6 题（21～26，共 60 分，按小问自评，小问分值由编者拆分）。
- 答案按官方参考答案；计算与推理逐题核对（11 题 8 g / 42 mL、18 题 C∶O＝3∶4、21(4) 22.2%、25(3) x＝15、26(2) 1∶2、26(7) 0.03 g）。表格类选项（14、16 题）改写成“操作——结论”文字选项；第 12 题选项补了各试管条件的简述（照图描述，不加图中没有的条件）。
- 配图 14 幅从原卷页图裁出，避开原图右下角的转载平台水印。
- 验证：`node tests/validate.mjs` 通过；总分 100；本地 playwright：化学真题列表出现本卷，“练 5 题”可进入，配图正常，无页面报错。

## 2026-11-22 · Claude Code · 苏州 2026 物理真题整理成可练版（main）
- 按 `assets/national/js-suzhou-2026-physics/` 原卷页图逐题人工录入 `english-src/papers/js-suzhou-2026-physics.json`，目录保留原卷、答案图片。整卷 30 题、满分 100：选择 12（2 分）、填空 9（每空 1 分，主观题自评）、解答 9（作图 8 分、计算 6×3、实验与综合）。
- 答案按官方参考答案，数值逐题重新演算一致（11 题 7 Ω、18 题 20.6 g / 1.03 g/cm³、19 题 480 kW、21 题 80 g、23 题 2×10⁵ Pa / 600 J / 20 W、24 题 0.06 m³、25 题 3 V / 3.6 W、29 题 6.05 m / 40 Ω / 15 ℃）。作图题 22 无法自动判分，写了作图要点并提示对照“查看原卷 / 答案”的答案图。小问分值由编者拆分。
- 配图 21 幅从原卷页图裁出；原图右下角有转载平台的水印，裁图时避开。
- 验证：`node tests/validate.mjs` 通过；总分 100；本地 playwright：物理真题列表出现本卷，“练 5 题”可进入，配图正常，无页面报错。

## 2026-11-22 · Claude Code · 江西 2026 物理、化学真题整理成可练版（main）
- 按 `assets/national/jx-2026-physics/`、`jx-2026-chemistry/` 原卷页图逐题人工录入 `english-src/papers/jx-2026-physics.json`、`jx-2026-chemistry.json`，目录保留原卷、答案图片。
- 物理 21 题、满分 80：填空 8（每空 1 分，主观题自评）、单选 9～12（2 分）、多选 13～14（3 分，官方答案 CD、BCD）、计算 3、实验与探究 4。化学 20 题、满分 70：单选 1～5（1 分）、6～10（2 分），选择填充 11～13（先选再填，按“选 1 分＋填 1 分”自评），填空与说明 4、实验与探究 2、综合计算 1。答案均按官方参考答案；计算数值逐题重新演算一致（如物理 16 题 340 m/s、17 题 11.7 Ω、19 题 1.03×10⁸ Pa，化学 19 题 2.12 g、20 题 365 kg、37%）。官方只给各题总分，小问分值由编者拆分并写进卷说明。
- `tools/build_english.mjs`：新增 `多项选择` 题型，`answer` 写数组即生成 `type: "multiple"`（页面原本支持多选）；答案校验改为逐个字母检查、多选至少 2 项。原有各卷重新构建后生成结果不变。顺带把该文件统一成 CRLF（之前混有 LF 行）。
- 第 18 题（化学）题干描述装置时不写“①为试管”，避免泄露第 (1) 问答案。
- 验证：`node tests/validate.mjs` 通过；物理总分 80、化学 70；本地 playwright：两卷都出现在真题列表，“练 5 题”可进入（物理前 5 题是填空主观题，显示“填空题 · 2 分”和配图），无页面报错。

## 2026-11-22 · Claude Code · 福建 2026 化学真题整理成可练版（main）
- 按 `assets/national/fj-2026-chemistry/` 原卷页图逐题人工录入 `english-src/papers/fj-2026-chemistry.json`，生成 `data/national/fj-2026-chemistry.js`；目录保留原卷、答案图片。
- 整卷 18 题、满分 100：选择 10（3 分），非选择 8 题（11～18，共 70 分）作主观题按小问自评。官方答案只给各题总分，小问分值由编者拆分并在卷说明里写明（方程式题按 3 分）。选择题答案逐题重新核对一致；14(3)① 30.0 g、17(2) 计算式已演算。
- 合订本缺第 18 题的答案页（`answerPages` 只有 p58-answer、p59，止于第 17 题），第 18 题按题给数据演算：NaCl 1.17 mg，含量约 0.059%，“符合”，并在解析里注明“官方答案页未收入合订本”。
- 第 17 题题干只写“过程如图 a～e”，不把图里的操作写成文字，避免直接泄露排序。
- 配图 10 幅从原卷页图裁出（第 17 题溶解度曲线和操作图拼成一张）。
- 验证：`node tests/validate.mjs` 通过；总分 100；本地 playwright：化学真题列表出现本卷，“练 5 题”可进入，配图正常，无页面报错。

## 2026-11-22 · Claude Code · 福建 2026 物理真题整理成可练版（main）
- 接着数学，按 `assets/national/fj-2026-physics/` 原卷页图逐题人工录入 `english-src/papers/fj-2026-physics.json`，生成 `data/national/fj-2026-physics.js`；目录条目保留原卷、答案图片。
- 整卷 31 题、满分 100：选择 14（2 分）；填空 6、作图 2、简答 1、实验 5、计算 3 作主观题（按每空 / 每步自评）。答案、计算题分步分值（29：2/2/2，30：2/2/4，31：1/3/3/1）和第 30(3) 题的等级评分都按官方参考答案；选择题、填空题和实验、计算题的数值逐题重新演算核对一致（如 17 题 6.6×10⁸ J、20 题 90%、24 题 2.3 m、27 题 7.9 g/cm³、28 题 8～16 W、31 题 h＝4 cm）。第 28(2) 题按官方写了并联、串联两种方案。
- `tools/build_english.mjs`：解答题大题支持 `section.label`，物理真卷的填空、作图、简答、实验、计算题显示真卷叫法，其他卷生成结果不变（重新构建后只有本卷数据和目录变化）。
- 配图 22 幅从原卷页图裁出，多块的（24、25、27、28、30 题）上下拼成一张，裁掉邻题文字。
- 验证：`node tests/validate.mjs` 通过；总分校验 100；本地 playwright：物理真题列表出现本卷，“练 5 题”可进入，配图正常加载，无页面报错。

## 2026-11-22 · Claude Code · 福建 2026 数学真题整理成可练版（main）
- 复查清单建议把福建 2026 数学、物理、化学从“只有原卷图片”补成逐题练习。本次先做数学：合订本是扫描件，没有文字层，按 `assets/national/fj-2026-math/` 的原卷页图逐题人工录入，新增 `english-src/papers/fj-2026-math.json`，`node tools/build_english.mjs` 生成 `data/national/fj-2026-math.js`，目录条目保留原有 `pages` / `answerPages`（原卷和答案图片照旧可看）。
- 整卷 25 题：选择 10（4 分）、填空 6（4 分）、解答 9（17～25 题，共 86 分），满分 150。答案与官方参考答案一致，选择、填空 16 题另逐题独立演算核对；解答题参考答案按官方解法整理，分步分值官方未给，由编者按步骤拆分并在卷说明里写明。题干、选项按原卷录入（第 2 题选项是图，写作“图 A～图 D”），第 23 题表格改成分段文字。
- 配图 12 幅从原卷页图裁出（`q02`～`q24.webp`），去掉了裁切边缘带进来的邻题文字。
- 验证：`node tests/validate.mjs` 通过；本地 playwright：全国真题数学列表出现“2026 年福建中考数学 · 25 道已整理题”，点“练 5 题”进入练习，配图正常加载，无页面报错。

## 2026-11-22 · Claude Code · “全国中考真题”页只放真题；英语“免费试一组”修复；早鸟卷评语改写（main）
- 复查发现（线上 playwright 实测）：“全国中考真题”页的数学、英语、物理列表混进了早鸟卷、同步章节卷、精编模拟卷（数学 31 项中 26 项不是真题、英语 34 项中 19 项、物理 30 项中 21 项），地区 / 年份筛选也混着这些卷；英语按题型“免费试一组”时，完形填空、阅读理解、七选五、短文填空 4 个题型直接弹出付费框，因为免费样题取的是目录里第一套含该题型的卷子，而它可能是同步卷 / 早鸟卷。
- `national-exams.js` 加 `isExamPaper`（非 earlybird / sync / claude），真题列表、筛选项、英语题型练习、免费样题来源都只用真题；未解锁时免费的那一组固定取全部真题里首套含该题型的卷子，不受地区 / 年份筛选影响。“本周一卷”等仍用全部卷的题，`loadSubject` 不动。
- 早鸟卷 75 分以上评语原为“放到中考里是稳稳的好成绩”，无依据，改为“能拿到这个分数，说明大部分考点已经掌握”。
- 验证：本地 playwright：真题页数学 5、英语 15、物理 9 项，全为真题；英语 11 个非作文题型“免费试一组”全部直接进入练习、不弹付费框；`node tests/validate.mjs` 通过。

## 2026-11-21 · Claude Code · 修正英语精编模拟卷（二）第 1 题；同步卷、精编卷逐题核对完毕（main）
- 英语精编模拟卷（二）第 1 题原为“There is ____ "u" in the word "useful", and it is ____ useful word.”，答案 D（an; a），解析“字母 u 读音以元音开头，用 an”是错的：字母 u 读 /juː/，以辅音音素开头，应用 a。为保留已作答记录（题目 id、答案字母不变），把题干里的字母 u 换成 f（读 /ef/，用 an），答案仍为 D，解析改为“看读音不看字母”并对比 useful、h、hour。七上早鸟卷同类题（a "u"、an "f"）原本就对。
- 本轮逐题人工核对完：同步章节卷数学 24 套、物理 19 套、化学 12 套，精编模拟卷数学 2、物理 2、化学 1、英语 3、语文 3 套（英语、语文核对客观题、默写和文言词义）。除上面这题和此前已改的九上数学早鸟卷第 21 题，未发现其他错误。题目依赖配图的少数小题（统计图、电路图、溶解度曲线）无法单凭文字核对，未改。
- 验证：`node tools/build_english.mjs` 只改动这一套的数据文件；`node tests/validate.mjs` 通过。

## 2026-11-21 · Claude Code · 修正九上数学早鸟卷第 21 题；逐题核对早鸟卷和小升初数学（main）
- 逐题人工核算了早鸟卷数学 6 套（七上、七下、八上、八下、九上、九下）、物理 4 套（八上、八下、九上、九下）、化学 2 套（九上、九下）和小升初数学 6 套（共 18 套、约 400 道），只发现 1 处错误：
  - 九上数学早鸟卷第 21 题（养鸡场）：题目写“面积为 150 m²”，答案却按 x(36－2x)＝150 化成 x²－18x＋75＝0 后“解得 x＝3、15”（实际该方程无整数解；3 和 15 对应的是面积 90 m²），得出“长 6 m、宽 15 m”（长比宽短）。改为面积 160 m²：x²－18x＋80＝0，x＝8 或 10，x＝8 时长 20 m 超过墙长舍去，得长 16 m、宽 10 m；评分点同步改。第（2）问（180 m² 不能达到）原本就对，不变。题号、题目 id 不变，做过这题的记录保留。
- 验证：`node tools/build_english.mjs` 只改动这一套的数据文件；`node tests/validate.mjs` 通过。

## 2026-11-21 · Claude Code · 新增九上英语同步章节卷 4 套；全量检查已上线卷子（main）
- 站长要求“检查和增加卷子”。九上同步章节卷原来只有数学、物理、化学，英语缺；新增 `english-src/papers/zz-sync-english-9up-1..4.json`（`node tools/build_english.mjs` 生成 `data/national/sync-english-9up-*.js` 和目录）：
  1. 学习方法与节日：by doing、how to do、宾语从句（that / if / whether，陈述语序，时态呼应、客观真理）、感叹句、the more ..., the more ...；
  2. 礼貌问询与成长变化：特殊疑问词宾语从句、whether ... or not、used to do / be used to doing、no longer、too ... to；
  3. 发明与规则：被动语态（一般现在、一般过去、情态动词被动，现在完成时被动拓展）、be used for、be allowed to、must / mustn't / needn't；
  4. 推测与音乐电影：must / might / could / can't 表推测、定语从句（who / that / which，最高级先行词用 that，whose 拓展）、prefer doing to doing。
  - 每套 46 题：单选 15×2、完形 10×1.5、阅读 2 篇 10×2.5、短文填空 10×1.5、书面表达 15，满分 100，不含听力；每题标考点、写坑点解析，书面表达有评分点和范文。人教版九年级新教材 2026 秋启用，单元标题未核实，所以按九上核心语法和话题编，不写具体单元名。
- 全量检查（`data/national` 157 套 + 目录）：选择题答案字母都在选项内、无重复选项、无空解析、填空答案齐全、同步卷 / 早鸟卷满分 100，“解析写选 X 和答案不符”2 处均是“误选 X”的坑点说明，非错误；跨卷相同题干只是“Which of the following is TRUE?”这类通用问法。发现两处数据小问题，暂不改：①构建脚本给同步卷、早鸟卷每道题写的 `grade` / `stage` 固定为“九下 / 9-down”（页面和学情分析都不读题目上的这两个字段，用的是目录里的 stage）；②湖南 5 套原卷数据文件用 `window.NATIONAL_PAPERS = {` 重置全局对象（浏览器里每套单独加载、取完即存进 Map，暂未见影响）。
- 主页“同步章节卷共 67 套”改为 71 套。
- 验证：`node tests/validate.mjs` 通过；新卷答案分布均衡，总分 100；本地 playwright：九上同步卷出现“英语”4 套，手机做完形填空显示正常。

## 2026-11-21 · Claude Code · 第二次打开秒开（Service Worker）；首屏不等权限接口；预加载真题目录（main）
- 站长反馈“所有网页加载太慢”。
- 新增 `sw.js`（Service Worker，中考 / 考证两站同一份，改一边要复制到另一边并 `cmp`）：网页本身先走网络、3 秒没回来或断网用上次存的版本；带内容哈希 `?v=`（8 位以上十六进制）的脚本、样式、题库直接用本机缓存、同一文件只留最新版本；其他静态文件先用缓存再后台更新；`/api/`、`/admin`、视频、`/cdn-cgi/` 不经过它。`index.html` 在 `load` 后注册（只在 https）。`_headers` 给 `/sw.js` 加 `no-cache`；要停用时把 `ENABLED` 改成 `false` 发布，访客下次打开自动注销并清缓存。
- 轻首页原来要等目录和 `/api/access/status`（经服务器查数据库）都回来才画；改为只等目录。完整首页等权限接口最多 2.5 秒，更晚回来且确认已购买时再画一次。
- `index.html` 预加载真题目录 `data/national-catalog.js?v=…`（发布脚本填入与 `national-exams.js` 相同的版本号，写成不带 `./` 的相对路径，避开按文件内容改版本号的替换），和页面脚本同时下载，少等一轮。
- 验证：`node tests/validate.mjs` 通过；本地 playwright：注册 SW 后第二次打开 182ms，21 个静态请求全部来自 SW；断网刷新首页照常打开；接口仍可被拦截；接口人为拖慢 8 秒时首屏卡片 176ms 出现，完整首页 2.9 秒。

## 2026-11-21 · Claude Code · 首页先出首屏再下小四门题库（main）
- 首页原来同时下载目录（约 20KB）和四科小四门题库 + 主观题（约 600KB），网络慢时大文件和目录抢带宽，学期、早鸟卷、同步卷、小升初这些首屏卡要等很久。改为目录下完（轻首页画出来）后再开始下小四门题库和主观题。
- 验证：`node tests/validate.mjs` 通过；本地模拟慢速手机网络（1.5Mbps、300ms 延迟，本地服务器未压缩）：首屏卡片 6.3 秒 → 4.3 秒，完整首页 17.8 秒 → 19.4 秒（线上有 br 压缩，题库只有本地的约 1/4，差距更小）；加载失败重试、打印场景回归通过。

## 2026-11-21 · Claude Code · 修复：微信等 App 里按“打印”没反应；打印直达链接（main）
- 站长反馈“有的卷子特别是小升初卷子，按打印没反应”。本地逐套测了全部 59 套早鸟卷 / 小升初卷的打印版，都能正常生成并调起打印；问题出在微信、抖音、QQ、小红书等 App 内置浏览器——它们直接忽略 `window.print()`，家长点了什么也不发生（家长多数是从微信、抖音点进来的）。
- `referrals.js` 新增 `safePrint`（两站共用，已复制到考证站并 `cmp` 一致，`index.html` 里 `referrals.js` v4→v5、`referrals.css` v1→v2）：识别 App 内置浏览器时不调打印，弹出说明“点右上角「···」选「在浏览器打开」再点打印，或复制链接用浏览器 / 电脑打开”，附可复制、可长按选中的链接；普通浏览器调打印后 1.5 秒内没有 `beforeprint`（有的手机自带浏览器不支持打印）也给同样提示。打印版“打印”按钮、全国原卷“打印”按钮都改用它。
- 打印直达链接：早鸟卷、小升初卷打印时链接是 `x4m.cc.cd/?print=卷子id`，复制到浏览器打开直接是这一套的打印版（只限早鸟卷、小升初卷这些限免卷）。
- 打印版只有一套卷时顶部两个下拉框是空的，改为隐藏。“打印整卷”模式提示改成“已选打印：点下面要打印的那一套，打开后点顶部‘打印’……”，原来写“点科目生成整套卷”，和小升初按章节列卷对不上。
- 验证：`node tests/validate.mjs` 通过；playwright：59 套逐套打开打印版无报错；微信 UA 点打印出说明和 `?print=xsc-math-1` 链接、不调打印；普通浏览器正常调打印；模拟打印无反应时 1.5 秒后出提示；打开 `?print=xsc-chinese-2` 直接是文言文卷打印版。

## 2026-11-21 · Claude Code · 小升初所有学期都看得到；网络不稳时首页不再整页打不开；静态文件缓存（main）
- 站长反馈“小升初看不见”：首页的“🎒 小升初衔接”卡原来只在学期选七上时显示，其他学期完全找不到。现在所有学期都显示：七上放在最上面（同原来），其他学期放在同步章节卷后面、默认收起成一行。主页 `?go=xsc` 直达链接不再把学期强制改成七上，只展开并滚到这张卡。
- 站长反馈“加载太慢、好多打不开”：首页同时下载十几个脚本（四科小四门题库约 600KB），任何一个文件网络抖一下失败，整页就被换成“题库暂时无法加载”，连已经显示出来的早鸟卷、同步卷、小升初都没了。改为：`loadScript`（app.js、national-exams.js）失败后隔 1 秒、3 秒自动再试两次；还是失败时轻首页保留（学期、早鸟卷、同步卷、小升初照常能用），底部加载卡改成“没加载下来 + 重新加载”；已经从轻首页点进做卷的不打断。
- 演示视频封面图（140KB）原来写在隐藏弹窗的 `poster` 上，每次打开首页都会下载；改成点开视频时才设置。
- 新增 `_headers`（发布脚本加入白名单）：`/data/*`、`/assets/*` 和带 `?v=` 版本号的 js / css 加 `stale-while-revalidate=604800`——缓存过期后先用本机旧文件马上打开，后台再更新，回访不用每个文件都等一次网络。
- 验证：`node tests/validate.mjs` 通过；本地 playwright：八上学期首页有小升初卡；`daode.js` 第一次失败自动重试后完整首页正常；`daode.js` 一直失败时轻首页 + 重新加载、小升初可展开做题；九上学期打开 `?go=xsc` 小升初卡展开、学期仍是九上。

## 2026-11-21 · Claude Code · 试卷填空题去掉重复的“第 N 题：”（main）
- 试卷填空题题干开头带“第 11 题：”（打印卷要用），手机做题页上方已经有“第 11 / 21 题”，题干里再出现一次显得乱；手机做题时去掉这个前缀（只去“第 N 题：”，英语的“第 N 空：”保留），打印不受影响。
- 验证：`node tests/validate.mjs` 通过；本地截图八上数学同步卷第 11 题。

## 2026-11-21 · Claude Code · 购买弹窗：兑换码直达（main）
- 购买弹窗手机上约 1500px 高，兑换框在最底下；顶部说明下加“已经买了？直接填兑换码 ↓”，点了滚到兑换框并聚焦输入框。
- 验证：`node tests/validate.mjs` 通过；本地截图检查，点击后兑换框在屏幕内、光标在输入框。

## 2026-11-21 · Claude Code · 错题本进度行、学情分析小改（main）
- 进错题本 / 到期复习 / 曾错题 / 收藏 / 重练错题时，题目卡右上角原来按历史记录算“本组已做 8 道 · 正确率 0%”（队列里本来就全是错过的题），一进来就是 0%，像在打击孩子；这几种模式改成只算这一次：“这次已做 x 道 · 做对 y 道”（`REVIEW_MODES`）。
- 学情分析：每科正确率下加一条进度条（85% 以上绿、60% 以上黄、以下红）；生成后按钮从“生成学情分析”改为“重新分析”（原来要重画首页才会变）。
- 验证：`node tests/validate.mjs` 通过；本地截图检查错题本、学情分析。

## 2026-11-21 · Claude Code · 修复：试卷里的填空题打不开（main）
- 手机上做同步章节卷、小升初卷、精编卷、早鸟卷时，一到填空题页面就报错卡住（`renderBlank` 抛 `Cannot read properties of undefined (reading 'map')`），后面的题和总结页都到不了。原因：这些卷子的填空题题干用 8 个下划线 `________` 表示一个空，`renderBlank` 按 4 个下划线 `____` 拆空，于是一个空被拆成两个，第二个空没有答案。共 382 道（86 套卷里的填空题）受影响；主观题里的“填空速记”用 4 个下划线，不受影响。
- 改成按“连续 4 个及以上下划线算一个空”拆（`/_{4,}/`），缺答案时也不再报错。
- `tests/validate.mjs` 新增检查：`data/national` 里全部 621 道填空题的空格数（同样规则）都等于答案数；主观题填空的检查改用同一规则。
- 验证：`node tests/validate.mjs` 通过；本地 playwright 模拟八上数学“三角形”同步卷从第 1 题做到第 21 题（含填空题）出总结页，无脚本错误。

## 2026-11-21 · Claude Code · 修复 ?go= 直达链接停在顶部（main）
- 线上实测 `x4m.cc.cd/?go=sync` 打开后停在页面顶部（改版前后都这样）：跳转用的是 `scrollIntoView({ behavior: 'smooth' })`，滚动动画进行中首页又会重画一次（免费额度状态回来、题库到齐），动画被打断。主页“家长入口”的早鸟卷、小升初、同步卷按钮和视频简介里的链接都受影响。
- 改成立即跳转（`block: 'start'`），之后的重画不改变上方内容高度，位置保持。
- 验证：本地预览 `?go=sync`、`?go=earlybird`、`?go=xsc`（会自动展开）三张卡都停在屏幕顶部。

## 2026-11-21 · Claude Code · 首屏提速：轻首页（main）
- 原来 `init()` 要等四科小四门题库（约 2.6 MB，压缩后约 560 KB）和主观题全部下完才画首页，而早鸟卷、同步卷要用的 `national-catalog.js` 还要等首页画完、在 `wireHome` 里才开始下载，两段串行。
- 现在：`init()` 一开始就并行下载目录；目录和登录状态到了、题库还没到时先画 `renderLiteHome()`（介绍、小升初、学期、早鸟卷、同步卷 + “其余内容还在加载”），`renderHome()` 在题库没到时自动走轻首页；题库到了再画完整首页。用户如果已经从轻首页点进了做题，不会被完整首页顶掉（看 `#liteLoading` 和 body.practice）。
- 首屏几张卡的事件抽成 `wireTopCards()`，完整首页和轻首页共用；`?go=earlybird/xsc/sync` 的跳转抽成 `jumpToGoTarget()`（目录提前到了以后原来的跳转分支不会再触发）。
- 验证：playwright 把四个小四门文件各延迟 4 秒：0.65 秒出轻首页（原来 4.7 秒才有内容），`?go=sync` 跳转正常；轻首页上切学期、切同步卷科目都生效，完整首页接上后保留选择；轻首页点进早鸟卷，题库到了也不会跳回首页；无脚本错误。正常网速下首页、搜索、小四门正常。`node tests/validate.mjs` 通过。

## 2026-11-21 · Claude Code · 同步卷做完：百分制得分 + 下一章（main）
- 手机上做完整套同步章节卷，总结页第一格从“本组作答 21”改为“本卷得分 x/100”（按卷面分值算，主观题按自评），并多一个“下一章：<章名> →”按钮，直接进同科目下一章的同步卷（走免费额度 / 前 5 题体验同样的流程）。
- 验证：`node tests/validate.mjs` 通过；本地模拟做完八上数学第一章，显示得分和“下一章：全等三角形”。

## 2026-11-21 · Claude Code · 演示视频加“题库可以免费拿”（main）
- 考证、中考两个演示视频结尾前各加 3.5 秒“🎁 题库可以免费拿”：① 先按 14.9 买（分享价或好友价）② 邀 3 位朋友也来买 ③ 返现 15 元，等于白用，还多 1 毛；底部“买完，题库里就有你的专属邀请链接”。考证视频 39 秒 → 43 秒，中考视频 46 秒 → 50 秒（CRF 30 压缩，约 3.5 / 4.0 MB），按钮文字、弹窗 aria-label、主页 videoSec 同步改。

## 2026-11-21 · Claude Code · 分享文案带上“邀 3 位返现 15 元”（main）
- 让每个新买家也有推广动力：买家发给朋友的邀请文案（`referrals.js`，两站一致）加一句“你买完也会有自己的邀请链接，邀满 3 位朋友返现 15 元，等于免费用”；未购买用户分享价用的文案（考证 `shareOfferMessage`、中考购买弹窗 `data-message`）加“买完还能邀 3 位朋友返现 15 元，等于免费用”。
- 买家邀请栏：角标从“朋友省 5 元 · 已邀 x/3”改为“邀满 3 位返现 15 元 · 已邀 x/3”（邀满后“奖励已到”），未邀请时的提示补上“邀满 3 位返现 15 元，题库等于免费”。中考题库 `referrals.js` 版本号 +1。

## 2026-11-21 · Claude Code · “题库可以免费拿”（main）
- 站长要求把“14.9 买 + 邀 3 位朋友返现 15 元 = 白用还多 1 毛”讲清楚，带动用户帮忙推广。未购买用户可见：首页（免费送横幅下）和购买页 / 购买弹窗都有金色折叠块“🎁 题库可以免费拿”，一句话路径 + 三步说明（先按 14.9 买 → 买完有邀请链接，朋友按好友价 14.9 买 → 邀满 3 位返现 15 元或换另一个题库，邀 1 位先解锁冲刺卷）。购买页默认展开，首页默认收起。
- 规则与 `functions/_referrals.js`、`referral_progress` 视图一致；写明“朋友用你的邀请码兑换才算”“双题库套餐不参加”；“还多 1 毛”只对按 14.9 买的人成立，所以第一步就是“先按 14.9 买”。
- 展开统计：考证 `free_way_open_kz`、中考 `free_way_open_x4m`（白名单和后台标签已加）。
- 验证：两站测试通过，本地截图检查。

## 2026-11-21 · Claude Code · 购买页整理（main）
- 分享组件（`share-offer.js`，两站一致）里的分享文案预览原来整段铺开（考证约 20 行），改成最多约 4 行、框内可滚动，“复制分享文案”仍复制全文。
- 邀请码输入框收成一行“按好友价 14.9 买的？点这里填邀请码”，原来的长说明并进标签；带着邀请码进来、或兑换时提示“需要邀请码 / 邀请码有误”时自动展开。
- 验证：两站测试通过；本地截图检查，考证购买页手机高度 2864px → 2324px。

## 2026-11-21 · Claude Code · 九年级“分科练习”标题间距（main）
- 九上 / 九下首页“分科练习”标题紧贴上面的本周一卷卡片，加 18px 上边距。

## 2026-11-21 · Claude Code · 首页整理（main）
- 站长反馈加了东西后板块凌乱。手机全页截图对比：八上首页高度 4745px → 约 3500px。
- 介绍卡：正文改一句话（早鸟卷测弱项 → 同步卷补 → 初三刷精编卷和真题），内容统计从 6 个胶囊改成一行小字。
- 小升初衔接卡只在七上显示，放到学期选择下面；`?go=xsc` 会自动切到七上并展开。
- 早鸟卡说明合成一段（含“告诉你错题集中在哪几章”），去掉单独的提示行；做法提示去掉“先选做法，再点科目”。
- 同步卷：说明缩成一行；每章一行（章名 + 题数/进度 + “手机做 / 打印”两个小按钮），原来每章两个大按钮“免费手机做整卷 / 免费打印整卷”，占三倍高度。免费额度在点按钮时弹窗说明，额度状态在“免费送”横幅里。
- “免费试用”卡改成一行横幅“免费送：1 套手机整卷 + 1 次整卷打印…”＋“完整版 19.9”按钮。
- 七年级到九上的“中考精编卷和全国真题”说明、打印练习卷、全题库找题改成可展开的一行（`.fold-row`），展开状态在本次访问内保留；顶部“找题”会展开并聚焦搜索框。按章节练、学情分析、本周一卷的说明各缩短为一句；“更新日志”标题不再折行。
- 验证：`node tests/validate.mjs` 通过；playwright 本地测：八上不显示小升初、七上显示；`?go=xsc` 切到七上并展开；“找题”展开搜索框并可搜到结果；打印折叠能展开；无脚本错误。

## 2026-11-21 · Claude Code · 整卷计时（main）
- 站长要求考试类的卷子加计时。`examTimerHTML()` 插在练习页顶部（`practiceShellHTML`），只在手机上做整套卷时出现：模式是早鸟卷 / 同步卷 / 精编卷，且整套题都在队列里（前 5 题体验、只练部分题不计时）。“开始计时”后倒计时，可暂停 / 继续 / 重新计时，超时变红；出总结时 `stopExamTimer()` 停表，早鸟卷总结和普通总结里都显示“用时 x（考试时长 y 分钟），是否超时”。用时按卷子 id 存在 localStorage `x4m-exam-timer-v1`。计时条 sticky，每秒只刷新文字。
- 时长（`paperMinutes`）：同步卷、小升初卷 90 分钟；七年级到九上早鸟卷按期末估（语文、数学 120，英语 100，物理 90，化学 60，小四门 60）；九下早鸟卷和精编卷按中考估（语文 150，数学、英语 120，物理 90，化学 60）。各地不同，站长可在考证题库后台“整卷计时”里改，`functions/api/config.js` 现在读 `site_config.exam_minutes` 的 x4m 部分并返回 `examMinutes`。
- 新统计事件 `x4m_timer_start`、`x4m_timer_done`（白名单已加，后台有中文标签）。
- 顶部站名下的小字“精编模拟卷 · 全国真题 · 可打印”改为“初一到初三 · 同步章节卷 · 可打印”。
- 验证：`node tests/validate.mjs` 通过；本地预览八上数学早鸟卷 120 分钟（开始 → 暂停 → 继续 → 出总结显示用时），同步卷整卷 90 分钟、只做前 5 题不出现计时；各类卷子的时长映射抽查正确；手机宽度排版正常。

## 2026-11-21 · Claude Code · 好友价和分享价不叠加，说清楚（main）
- 站长问：点朋友链接拿到好友价（已省 5 元），再分享是不是又省 5 元？系统本身不会自动叠加，但闲鱼是人工卖，页面上“好友价 14.9”和“分享后 ¥14.9 / 分享得 ¥5 优惠”同时出现，容易被理解成 19.9－5－5。
- `share-offer.js`（两站一致）：点朋友邀请链接进来的访客（`?invite=` 或本机 60 天内记住的邀请码）不再生成分享验证码，组件改为提示“你可以直接买好友价 ¥14.9，分享价和好友价二选一、不叠加”；标题“分享得 ¥5 优惠”改为“分享价（比原价省 5 元）”，说明里加“不叠加，最低 ¥14.9”。组件在关着的弹窗里时不再挂载，等弹窗打开再挂——原来中考题库每个访客一进首页就会在 `share_offers` 建一条记录。
- `referrals.js`（两站一致）：好友横幅写明“好友价和分享价不叠加，最低就是 14.9 元”。
- 考证题库购买页：邀请来的访客，第二个选项从“分享后购买”换成“好友价（朋友邀请）”，按钮用后台“好友价”商品的链接和口令（`/api/access/friend-offer`）；所有人都能看到一行“优惠不叠加：原价 / 分享价 / 好友价只能选一种，最低 ¥14.9”。中考题库购买弹窗的价格说明加同样一行；`index.html` 里两个脚本版本号 +1。
- 后台：核对分享验证码卡片写明两种价格分别发什么码（分享价 = 原价商品改价、发普通码；好友价 = 好友价商品、发好友价码），已经拍了好友价的不能再拿分享码减价；核对结果状态改为“原价商品改价到 14.9，发普通兑换码（不和好友价叠加）”；闲鱼购买设置里说明好友价商品在哪展示。
- 没改数据库结构（生产迁移需要站长确认），不叠加靠页面不发分享码 + 后台说明。
- 验证：`npm test`、`node tests/validate.mjs` 通过；playwright 模拟两站“无邀请 / 有邀请”四种情况，选项、链接、提示文字正确，有邀请时没有请求 `/api/share/me`；中考题库弹窗打开前不请求。

## 2026-11-21 · Claude Code · 分享预览 Open Graph 标签（main）
- `index.html` 加 og:type / og:title / og:description（同 meta description）/ og:image（演示视频封面，带站名和卖点）/ og:url，QQ、钉钉、微博等读取 OG 的地方分享链接时有标题、简介和图。

## 2026-11-21 · Claude Code · 中考演示视频加“做完就知道该补哪几章”（46 秒）（main）
- 早鸟卷按章推荐同步卷是“科学刷题”最直观的一步，判断为重大更新，重做中考演示视频：早鸟卷之后插入 100 帧“做完就知道该补哪几章”（截图 12-rx，模拟一次九上数学作答），后面整体顺延，共 1390 帧（46 秒）。结尾副标题改为“初一到初三 · 同步章节卷 · 中考精编卷 · 可打印”，和首页新介绍一致。
- 新截图里同步卡片带上了期末节奏一行。成片按 CRF 30 压缩后替换 `assets/video/zhongkao-demo.mp4` 和封面；按钮“▶ 46 秒看怎么用”、弹窗 aria-label 同步改。

## 2026-11-21 · Claude Code · 同步卷期末节奏（main）
- 同步卡片加一行 `syncPlanHTML`：本学期还没做的同步卷 ÷（离期末周数 − 2）＝每周做几套，最后 2 周留给错题和早鸟卷。期末日期默认按多数地区估（上学期 1 月 18 日、下学期 6 月 28 日；九下按中考估 6 月 20 日），页面写明“按多数地区估的”，可以展开改，按 up / down / zhongkao 分别存在 localStorage `x4m-final-*`。
- 不在当前学期的卷（如 11 月看八下）不算节奏，只提示“开学后学完一章做一套，寒假 / 暑假可以预习前一两章”。
- 验证：`node tests/validate.mjs` 通过；本地预览八上、九上（9 周、每周 3 套）、八下 / 九下（下学期提示）、改日期后重算都正常。

## 2026-11-21 · Claude Code · 早鸟卷做完按章开“补卷处方”（main）
- `syncPrescriptions(wrongQs, subject, stage)`：错题按 `q.unit` 计数，取错得最多、且有同步卷的 3 章；只推荐本学期及以前的同步卷（`stageOrder`）。早鸟卷里跨学期的合并模块用 `RX_UNIT_ALIAS` 对应：轴对称与旋转 → 八上·轴对称 / 九上·旋转，统计与概率（综合）→ 八下·数据的分析 / 九上·概率初步。
- 早鸟卷总结页“下一步”改为逐章列出“XX 错 N 题 → 做「章名」”，点了走 `claudePaperAction(id, 'phone')`（免费额度 / 前 5 题体验，和同步卡片一致），保留“看全部同步章节卷”。英语早鸟卷的模块是题型（完形、阅读等），对不上同步卷，仍显示原来的通用入口。
- 新统计事件 `eb_rx`（白名单已加；考证题库后台标签同步加）。
- 验证：`node tests/validate.mjs` 通过；本地预览八上数学、九上数学、八上物理模拟作答，推荐章节和卷子正确，八上不会推荐到九上的“旋转”。

## 2026-11-21 · Claude Code · 同步章节卷显示进度（main）
- `syncPaperProgress(paperId, progress)`：按题目 id 前缀 `national-<paperId>-q` 统计本机已做、答对题数。同步卷每行显示“已做 N 题，对 M 题”；做过至少一套后，卡片上方显示“已经做过 x / y 套，下一套：<章名>”（下一套 = 按章节顺序第一套还没做的）。
- 样式用站点已有的 `--green` / `--green-soft`，深色模式跟着走。
- 验证：`node tests/validate.mjs` 通过；本地预览模拟做了 8 题，显示“已做 8 题，对 6 题”“下一套：全等三角形”，测试数据已清掉。

## 2026-11-21 · Claude Code · 首页介绍改成初一到初三（main）
- 首页介绍原来只讲“精编模拟卷 · 全国真题”（初三用的东西），而题库现在大头是 67 套同步章节卷和早鸟卷。改为“初一到初三 · 同步章节卷 · 中考精编卷”，正文按“早鸟卷测弱项 → 同步章节卷补 → 初三刷精编卷和真题”写；核心表达那句不动。
- `index.html` 的 meta description 同步更新（原来漏了化学、早鸟卷、同步章节卷）。

## 2026-11-21 · Claude Code · 同步章节卷：八下英语 4 套（main）
- 新增 `zz-sync-english-8down-1..4.json`。人教版 2024 新教材八下单元名已核对：Time to Relax、Stay Healthy、Growing Up、The Wonders of Nature、Nature's Temper、Crossing Cultures、A Good Read、Making a Difference。各单元具体语法分布没查到可靠来源，所以 source 只写话题和八下常考语法（不定式、used to、过去进行时、现在完成时等），不写“某单元学某语法”。
- 阅读材料里的数据（珠峰 8,848.86 米、长江约 6,300 千米且为世界第三长河、撒哈拉约 900 万平方千米、维多利亚瀑布高约 108 米宽约 1,700 米、鲁滨孙在岛上 28 年等）都是公开常识。
- 答案字母打散后 8down-4 阅读出现 CDCDCD，手工交换 28、29、35 三题；逐题核对答案文本不变。
- 更新记录里的 Nature’s Temper 用弯撇号，避免再出现字符串引号问题。同步章节卷共 67 套（英语 12）。
- 验证：build、`node tests/validate.mjs`（含语法检查）通过。

## 2026-11-21 · Claude Code · 中考演示视频压缩（main）
- `assets/video/zhongkao-demo.mp4` 重新编码（H.264 CRF 30、faststart），11.3 MB → 3.5 MB，时长不变（43 秒），画面文字清晰。手机流量下打开更快。
- `promo-video/src/Kaozheng.tsx`、`capture-kaozheng.cjs` 已加备考计划片段（考证视频 39 秒）。

## 2026-11-21 · Claude Code · 同步章节卷：九下物理信息与能源（main）
- 新增 `zz-sync-physics-9down-3.json`（unit“九年级·信息与能源”）：信息的传递、能源与可持续发展两章合一套。物理同步卷补齐为 19 套。
- 之前的更新记录写“物理八上到九下 18 章全部上线”，实际缺这两章；更新记录和主页文案一起改为“19 套全部上线”。同步章节卷共 63 套。
- 验证：build 通过、`node tests/validate.mjs` 通过。

## 2026-11-21 · Claude Code · 修复 app.js 语法错误；自检加语法检查（main）
- fdd5c9c 的更新记录里 `Let's Communicate!` 的撇号没转义，app.js 解析失败，整站脚本不能运行（推送时检查链写成了 `&&` 后接 `;`，语法检查失败后仍然提交推送了）。1709b54 改成弯撇号修复。
- `tests/validate.mjs` 开头加了一步：app.js、national-exams.js 等前端脚本用 `vm.Script` 只编译不运行，有语法错误直接 FAIL。已用出错版本验证能拦住。
- 以后的推送命令：语法检查、validate、提交、推送全部用 `&&` 串起来。

## 2026-11-21 · Claude Code · 同步章节卷：八上英语 4 套（main）
- 新增 `zz-sync-english-8up-1..4.json`（人教版 2024 新教材八上，单元名已核对：Happy Holiday、Home Sweet Home、Same or Different?、Amazing Plants and Animals、What a Delicious Meal!、Plan for Yourself、When Tomorrow Comes、Let's Communicate!），两单元一套，46 题 100 分，题型同七下。
- 答案字母用打散脚本重排（解析无选项字母引用，0 处改动），8up-2 完形开头 ABCD 连号，手工交换 17、18 两题选项。逐题核对了答案文本未变。
- 同步章节卷共 62 套（数学 24、物理 18、化学 12、英语 8）。
- 验证：build 通过、`node tests/validate.mjs` 通过。

## 2026-11-21 · Claude Code · 同步章节卷：七下英语 4 套；打印卷显示分值（main）
- 新增 `zz-sync-english-7down-1..4.json`（人教版 2024 新教材七下，两单元一套）：Units 1–2 Animal Friends / No Rules, No Order、3–4 Keep Fit / Eat Well、5–6 Here and Now / Rain or Shine、7–8 A Day to Remember / Once upon a Time。题型同七上小升初英语卷：单选 15×2、完形 10×1.5、阅读 2 篇 10×2.5、短文填空 10×1.5、书面表达 15，共 46 题 100 分。短文原创；阅读 B（屠呦呦）只用公开的生平事实。答案字母手工分布，每节 A–D 各 2–4 个，没有跑打散脚本。
- 修正：`paperFromQuestions` 的 `scoreNote` 原来只对早鸟卷生效，同步章节卷打印时各大题没有“每题 X 分，共 Y 分”；条件改为 `q.earlybird || q.sync`。
- 同步章节卷共 58 套（数学 24、物理 18、化学 12、英语 4）。
- 验证：build 通过、`node tests/validate.mjs` 通过；本地预览七下同步卷出现“数学 / 英语”两个标签，手机宽度排版正常；英语、化学同步卷打印分值合计都是 100。

## 2026-11-21 · Claude Code · 同步章节卷：九下化学 5 套，化学全册齐全（main）
- 新增 `zz-sync-chemistry-9down-1..5.json`：金属和金属材料、溶液、常见的酸和碱、盐和化肥、化学与生活。酸和碱、盐和化肥两套同属 unit“第十、十一单元·酸碱盐”（order 3、4）。同步章节卷共 54 套（数学 24、物理 18、化学 12）。
- kp 细化（金属的化学性质、铁的冶炼、溶质质量分数、中和反应、复分解反应、化学肥料等），并补进 `tools/units.mjs` 对应单元，以后真题也能直接归章。
- 选择题答案字母已打散，两处解析字母同步改并人工核对。
- 验证：build 通过、`node tests/validate.mjs` 通过。

## 2026-11-21 · Claude Code · 同步章节卷：九上化学第四至七单元（main）
- 新增 `zz-sync-chemistry-9up-4..7.json`：自然界的水、质量守恒与化学方程式、碳和碳的氧化物、燃料及其利用。九上化学 7 个单元齐全，同步章节卷共 49 套（数学 24、物理 18、化学 7）。
- 验证：build 通过、`node tests/validate.mjs` 通过。

## 2026-11-21 · Claude Code · 同步章节卷：九上化学第一至三单元（main）
- 新增 `zz-sync-chemistry-9up-1..3.json`：走进化学世界、空气和氧气、物质构成的奥秘（unit 与精编卷化学单元名一致）。同步章节卷共 45 套。
- 验证：build 通过、`node tests/validate.mjs` 通过。

## 2026-11-21 · Claude Code · 同步章节卷：九下物理 2 章（main）
- 新增 `zz-sync-physics-9down-1..2.json`：生活用电、电与磁（信息与能源不单独出卷）。同步章节卷共 42 套（数学 24、物理 18）。
- 验证：build 通过、`node tests/validate.mjs` 通过。

## 2026-11-21 · Claude Code · 同步章节卷：九上物理 5 章（main）
- 新增 `zz-sync-physics-9up-1..5.json`：内能与热机、电流和电路、电压电阻、欧姆定律、电功率（unit 用“九年级·…”与精编卷一致）。同步章节卷共 40 套（数学 24、物理 16）。
- 验证：build 通过、`node tests/validate.mjs` 通过。

## 2026-11-21 · Claude Code · 学情分析“去补”按钮＋学期 4 步用法（main）
- 学情分析的“需要加强”章节，题库里有这一章的题时显示“去补 →”按钮，点了直接进按章节练（同步卷、早鸟卷、精编卷里这一章的题，未购买时按原规则只含可免费的题）。`wireAnalysis()` 在生成分析和首页重绘时都会绑定。
- 学期条下加折叠的“X上怎么用这个题库？4 步走”：先测（早鸟卷）→ 按章补（同步章节卷／按章节练）→ 每周一卷打印登记 → 错题 1/3/7/14 天复习、每周看学情分析、期末前再测对比；九年级加一句精编卷和真题。
- 按章节练副标题改为“同步卷 · 早鸟卷 · 精编卷”。app.js 统一为 CRLF（之前 sed 改动导致混合换行）。
- 验证：`node tests/validate.mjs` 通过；本地预览造数据后学情分析显示“九上·二次函数（38%）去补 →”，点击进入按章节练二次函数。

## 2026-11-21 · Claude Code · 同步章节卷：八下物理 5 章（main）
- 新增 `zz-sync-physics-8down-1..5.json`：力与运动和力、压强、浮力、功和机械能、简单机械。同步章节卷共 35 套（数学 24、物理 11）。
- 验证：build 通过、`node tests/validate.mjs` 通过。

## 2026-11-21 · Claude Code · 同步章节卷：八上物理 6 章（main）
- 新增 `zz-sync-physics-8up-1..6.json`：机械运动、声现象、物态变化、光现象、透镜及其应用、质量与密度（unit 与精编卷物理章节名一致，按章节练里合并）。同步章节卷卡片在八上出现“数学／物理”切换。
- 验证：build 通过、`node tests/validate.mjs` 通过。

## 2026-11-21 · Claude Code · 旧名清理（main）
- 每日一题分享文案“中考提分每日一题”改为“爱丽克丝中考题库 · 每日一题”；`referrals.js` 与考证题库同步（标签改为“中考题库”）。
- 验证：`node tests/validate.mjs` 通过。

## 2026-11-21 · Claude Code · 演示视频加同步章节卷（43 秒）（main）
- 重大更新（新卷种同步章节卷、早鸟卷打印整卷）同步到演示视频：第 1 步早鸟卷加“怎么做：手机上做／打印整卷／纸上登记”，新增第 2 步“同步章节卷，一章一套补弱项”（九上数学截图），后面顺延；结尾卖点加“同步章节卷 一章一套 · 前 5 题免费试”。`capture-zhongkao.cjs` 新增 01b-grid、11-sync 两张截图。
- 首页按钮、视频弹窗 aria-label 改为 43 秒；成片和封面复制到 `assets/video/`，主页同步。
- 验证：成片时长 43.0 s，抽帧检查第 2 步和结尾画面。

## 2026-11-21 · Claude Code · 同步章节卷：七下数学 6 章＋几何配图工具（main）
- 新增 `zz-sync-math-7down-1..6.json`：相交线与平行线、实数、平面直角坐标系、二元一次方程组、不等式与不等式组、数据的收集整理与描述。同步章节卷数学共 24 套（七上由小升初衔接卷承担）。
- 新增 `tools/figure_svg.py`：按坐标生成与精编卷同风格的 SVG 几何图；七下第一章 9、19、20、21 题配图放在 `assets/national/sync-math-7down-1/`。
- 验证：build 通过、`node tests/validate.mjs` 通过；本地预览配图显示正常。

## 2026-11-21 · Claude Code · 同步章节卷：八下数学 5 章（main）
- 新增 `zz-sync-math-8down-1..5.json`：二次根式、勾股定理、平行四边形、一次函数、数据的分析。同步章节卷数学共 18 套（七下待补）。
- 验证：build 通过、`node tests/validate.mjs` 通过。

## 2026-11-21 · Claude Code · 同步章节卷：九下数学 3 章（main）
- 新增 `zz-sync-math-9down-1..3.json`：反比例函数、相似、锐角三角函数（投影与视图需要三视图配图，暂不出）。同步章节卷数学共 13 套。
- 验证：build 通过、`node tests/validate.mjs` 通过。

## 2026-11-21 · Claude Code · 首页“现在题库里有”（main）
- 简介卡核心表达下面加一行内容统计：早鸟卷、小升初、同步章节卷、精编卷、全国真题的套数，小四门题数。按目录和题库实时计算，加卷自动变，不写死数字。
- 验证：本地预览手机宽度显示正常。

## 2026-11-21 · Claude Code · 同步章节卷：八上数学 5 章（main）
- 新增 `zz-sync-math-8up-1..5.json`：三角形、全等三角形（归入“八上·三角形与全等”）、轴对称（新章节“八上·轴对称”）、整式的乘法与因式分解、分式。每章只用本章及以前学过的知识（全等章不用等腰三角形性质，八上不用勾股和根号）。
- 九上卷标签去掉“第二十一章”等章号，只写章名（新版教材章号可能不同）。
- 验证：build 通过（每套 100 分）、`node tests/validate.mjs` 通过；本地预览八上卡片 5 章。

## 2026-11-21 · Claude Code · 同步章节卷（首批九上数学 5 章）（main）
- 新卷种 `sync: true`（`english-src/papers/zz-sync-math-9up-1..5.json`）：一元二次方程、二次函数、旋转、圆、概率初步，每章单选 10×3、填空 6×3、解答 5 题 52 分，共 21 题 100 分，带坑点和解析。`build_english.mjs` 支持 sync（meta“同步章节卷”、按 `paper.unit` 归章节、总分校验 100、目录带 `sync/stage/unit/order/label`）；`national-exams.js` 同精编卷免费前 5 题；不计入全国真题。
- 首页早鸟卡片下加“📘 X上同步章节卷”卡片（按当前学期列出，手机做／打印走原来的免费名额和前 5 题体验）；七上显示“七上章节卷就是小升初衔接”。`?go=sync` 直达。练习页模式名“同步章节卷”。
- 早鸟卷结算页：有对应学期同科的同步卷时，加“去同步章节卷补弱项 →”。
- 试做结算页（精编卷／同步卷只做了前 5 题）：说明“这套卷还有 N 题”和完整版包含的内容，按钮“看看完整版”。
- 答案位置用 rebalance 脚本打散（几何点名题手动对调，解析不动）。
- 验证：build 通过、`node tests/validate.mjs` 通过；本地预览九上卡片 5 章、试做 5 题后结算页显示“还有 16 题”。

## 2026-11-21 · Claude Code · 早鸟卷、小升初卷可打印整卷＋纸上登记（main）
- 早鸟卡片、小升初卡片加“怎么做：📱 手机上做 / 🖨 打印整卷 / ✍️ 纸上做完，登记”。打印整卷不走 claimFree（限时免费、不占免费打印次数），统计事件 `earlybird_print` / `xsc_print`（`_stats.js` 白名单已加）。
- 纸上登记：可填总分（不填则按错题号估算），点出错题号；每题按对错写入进度（错题进错题本、1/3/7/14 天复习、学情分析计入），保存分数并显示鼓励语，首登记同样计 `earlybird_done` / `xsc_done`。
- `paperFromQuestions`：整套卷（同一 paperId）按题号顺序分大题、同名大题不合并（小升初语文 3 原来会把 7、8 题并到前面）；同一篇阅读材料只印一次，后面注明“见前文《…》”；早鸟/小升初卷每大题写“每题 X 分，共 Y 分”；填空题去掉题干里重复的“第 n 题：”；早鸟卷主观题标题用大题名（原来显示“早鸟自测（3分）”）。
- `build_english.mjs`：语文卷的“解答题”按题干前缀拆成“名著阅读”“写作”“语言运用”。七上语文作文题与九下重复（都是“原来，我也可以”），改为半命题“第一次______”。
- 验证：`node tests/validate.mjs` 通过；本地预览七上语文打印（分值、见前文、名著/写作分题正确），小升初数学纸上登记（填 81 分、错 3 题 → 进错题本、按钮显示“上次 81 分”）。

## 2026-11-21 · Claude Code · 选择题答案位置打散＋题干修正（main）
- 检查发现精编卷、早鸟卷、小升初卷的选择题答案字母扎堆（七下、八上、八下英语完形 10 题全是 A，不少卷单选 B 占一半以上、D 几乎不用），容易被猜出规律。用脚本把每个板块的正确项和目标位置的选项对调，A～D 大致均分、不连着重复；解析里提到的选项字母同步互换并按字母顺序整理。题号、题目 id、选项内容不变。
- 不动的题：选项是有序数字、带“①②/以上/都”的组合项、题干或选项里有字母（几何点名、维生素 A～D、化学元素）的题。
- 题干：七上生物第 21 题“图中生物”改“上述生物”；九下语文第 15、18 题去掉“画线句”说法（直接引出原句）；精编物理（二）第 22 题“如图所示的装置”改为写明器材。
- `build_english.mjs`：目录排序的比较函数改成前后一致（两张都是福建卷时返回 0），之前每次构建福建卷顺序都会变。
- 不写入 UPDATE_LOG（属于修正）。
- 验证：`node tools/build_english.mjs` 通过（总分 100、答案在选项里）；数学 10 套逐题验算、英语三套语法完形核对；`node tests/validate.mjs` 通过；本地预览小升初数学第 1 题按新答案判分正确。

## 2026-11-20 · Claude Code · 八下早鸟卷全科，六个学期出齐（main）
- 新增 `zz-earlybird-8down-*.json` 八科（stage 8-down）。语文课外古诗《滁州西涧》、课外文言《黔之驴》，记叙文、说明文原创。`units.mjs` 数学新增“八下·勾股定理”，八下各科补知识点。
- 七八年级早鸟卷卡片说明、结算鼓励语改为“期末考试”口径（九年级仍为中考）；练习页模式名“中考早鸟自测”改为“早鸟自测”。
- 早鸟卷合计：七上 7、七下 7、八上 8、八下 8、九上 7、九下 9，共 46 套。

## 2026-11-20 · Claude Code · 八上早鸟卷全科（main）
- 新增 `zz-earlybird-8up-*.json` 八科（stage 8-up），物理结构同九上卷（选择 10、填空 8、实验与计算 6）。语文课外古诗《宿建德江》、课外文言《与顾章书》，记叙文、说明文原创。
- `units.mjs`：八上各科补知识点。

## 2026-11-20 · Claude Code · 七下早鸟卷全科（main）
- 新增 `zz-earlybird-7down-*.json` 七科（stage 7-down），结构同七上卷。语文课外古诗《冬夜读书示子聿》、课外文言《欧阳修苦读》，记叙文、散文原创。
- `units.mjs`：数学新增“七下·平面直角坐标系”“七下·数据的收集整理与描述”，七下各科补知识点。

## 2026-11-20 · Claude Code · 七上早鸟卷全科（main）
- 新增 `zz-earlybird-7up-{chinese,english,daode,lishi,dili,shengwu}.json`（数学上一批已加）。语文结构同九上卷（课外古诗、课外文言、原创记叙文和散文、名著、作文），英语同九上卷（51 题），小四门 20 选择＋材料题。
- `units.mjs`：道法七上、历史七年级、地理七上、生物七上补知识点；地理新增“七上·陆地和海洋”（板块构造移入）。

## 2026-11-20 · Claude Code · 演示视频重做＋七上早鸟卷数学（main）
- 演示视频改为 39 秒：先测（按学期早鸟卷）→ 按章节补 → 小升初衔接 → 每周一卷打印登记 → 错题复习 → 学情分析，结尾加核心表达。`capture-zhongkao.cjs` 改为读本地预览（BASE，默认 8777）并给学情分析写演示用做题记录；BGM 36 秒改循环。index.html、app.js 按钮、主页 videoSec 改为 39。
- 新增 `zz-earlybird-7up-math.json`（stage 7-up，23 题）；`units.mjs` 数学补七上各章（有理数的运算、整式的加减、一元一次方程、几何图形初步）。

## 2026-11-20 · Claude Code · 小升初衔接栏目（main）
- 新增 13 套 `english-src/papers/zz-xsc-*.json`（`earlybird: true`、`stage: "xsc"`、`unit`、`order`）：数学按七上 6 章各一套（单选 10×3＋填空 6×3＋解答 52），英语 Starter Units 1–3、Units 1–2、3–4、5–7 各一套（单选 15×2、完形 10×1.5、阅读 10×2.5、短文填空 10×1.5、书面表达 15），语文积累运用与古诗词、文言文、现代文阅读与写作各一套。均 100 分，build 校验通过。
- `units.mjs`：`paper.unit` 存在时整套归入该章；build 给小升初题打 meta“小升初衔接”、grade“小升初”。数学章节名与精编卷一致（如“七上·有理数”），按章节练里会合并。
- 首页学期条上方加折叠卡片“🎒 小升初衔接”（语数英切换，每章一个按钮，显示上次得分），`?go=xsc` 直达；结算页四档鼓励语单独一套（初一内容，不按中考口径），统计事件 `xsc_done` / `xsc_75`。早鸟卡片按学期筛选，不会混入小升初卷。
- 修正：分科卡片“全国真题”的套数和地区列表排除早鸟卷（原来把早鸟卷算成真题，地区里出现“早鸟自测”）。`tests/upgrade-20261118.mjs` 英语真题计数排除早鸟卷。
- 验证：`node tools/build_english.mjs`、`node tests/validate.mjs` 通过；本地预览确认卡片、科目切换、做题判分和解析显示。

## 2026-11-20 · Claude Code · 首页按学期组织＋中考早鸟自测卷（第一批）＋打开慢提示（main）
- 首页顶部加“孩子现在在哪个学期”（七上～九下，与小四门共用 state.stage）。早鸟卷按学期筛选；初一初二不显示主科中考精编卷/真题（提示初三再刷），本周一卷只保留小四门；分科默认全部收起（原来英语默认展开）。
- 中考早鸟自测卷：`english-src/papers/zz-earlybird-*.json`（`earlybird: true`、`stage`），build_english 支持 section.score 计分、回答问题自定义分值，并校验总分 100；早鸟卷不进全国真题、精编卷、分科练习列表。首页卡片限时免费、不占免费名额，做完出百分制总分和四档鼓励语，统计 earlybird_done / earlybird_75。已上线九下（中考全范围）语文、数学、物理、化学。
- index.html 加载超过 4 秒显示“换个网络或多试几次”；分享文案、邀请文案和两种海报加同样提示。

## 2026-11-20 · Claude Code · 分享海报（二维码）（main）
- 同步 `share-offer.js`（二维码海报），解锁弹窗的分享组件加中考题库海报标题和卖点。

## 2026-11-20 · Claude Code · 分享得 5 元＋精编卷题干对标中考真卷（main）
- 解锁弹窗加“分享得 ¥5 优惠”组件（`share-offer.js`、`functions/_share.js` 与考证题库同一份），价格说明加“分享价 14.9”。中间件转发 `/api/share/*`。
- 精编卷题干对标中考真卷加长：数学（二）21～23 题改为统计表＋概率、方程组＋不等式组＋一次函数、综合实践活动记录；物理（二）21～28 题加情境、实验步骤、数据表、参数表和故障分析；化学（一）17、20、21、22 题加生活情境、器材药品选择、完整探究流程、分次加酸数据；语文（三）记叙文扩到约 1100 字、说明文约 790 字。分值、题号不变。英语（三）阅读篇幅与真卷相当，未改。
- 不写入 UPDATE_LOG（站长要求）。

## 2026-11-20 · Claude Code · 考证演示视频随自测卷题型调整重渲染（main）
- `Kaozheng.tsx` 字幕改为“题型题量和真实考试一致”“60% 算基础过关”；`capture-kaozheng.cjs` 出分截图改为隔题答对（适配 55 题）。

## 2026-11-20 · Claude Code · 考证演示视频加早鸟自测；首页核心表达（main）
- `promo-video/`：`capture-kaozheng.cjs` 支持 `BASE` 环境变量和 playwright-core + 本机 Edge；新增早鸟自测三张截图（首页入口、选卷、出分）；`Kaozheng.tsx` 改为 35 秒：早鸟自测 → 新利润表专题 → 结尾“有能力 / 有方法 / 有诚意”。成片放在 quiz-bank-app 和 tina-home。
- 首页介绍卡加一句核心表达：有能力、有决心、有诚意，用科学的刷题方法帮孩子把考点真正掌握，中考稳稳提分。
- 验证：`node tests/validate.mjs` 通过。

## 2026-11-20 · Claude Code · 分支 `claude/brand-video-faq`（2026-11-20 站长确认后合并 main 上线）
- 改名「爱丽克丝中考题库」：标题、页头、manifest、兑换提示、考点页、推荐卡片。存储 key 和兑换码范围不变。
- 新增「爱」圆形徽标 `assets/icons/elx-badge.svg`（站点图标 + 页头）。点徽标去作者主页 elx.cc.cd，点文字仍回题库首页。
- 购买窗口：加「原价 19.9 不用填邀请码 / 好友价 14.9 的条件」说明，以及“买之前常见问题”折叠区。
- 新增 33 秒使用演示视频 `assets/video/zhongkao-demo.mp4`（打印本周一卷 → 纸上做 → 登记错题 → 1/3/7/14 天复习 → 免费试 / 19.9）。首页简介卡加「▶ 30 秒看怎么用」，点了才加载视频（统计事件 demo_video）。源码见 `promo-video/`。
- promo-video 加考证题库视频（Kaozheng 组合，利息收入坑点题演示），成片在 quiz-bank-app 和 tina-home 各自分支。
- README 删掉“没有付费锁、兑换码”的旧说明；新增 AGENTS.md、CLAUDE.md、本文件。
- 原因：Codex 2026-11-19 购买体验审查 + 站长要求（品牌统一、视频引流）。
- 验证：`node tests/validate.mjs` 通过；本地 iPhone 13 视图截图检查页头、购买窗口和视频弹窗（点击前不请求 mp4，点击后播放），无脚本报错。

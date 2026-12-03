# 网页直付配置指南（爱发电 · 双站共用）

两站（中考题库 `x4m.cc.cd` / 考证题库 `tinawin.cc.cd`）共用逐字节一致的 `functions/_pay.js` 与共享 D1 数据库 `quiz-bank-access`（绑定名 `DB`）。**未在 Cloudflare Pages 配置以下环境变量时，前端直付按钮自动隐藏，现有闲鱼购买流程 100% 不受影响。**

---

## 一、爱发电官方接口核对结论

1. **下单链接与“自选金额”结论**：
   - 爱发电官方下单页 `https://afdian.com/order/create` 支持通过 `plan_id` + `custom_order_id` 跳转固定金额方案，并在付款后将 `custom_order_id` 原样带回 Webhook 与 `query-order` 接口。
   - 爱发电**不支持**通过 URL 参数对“自选金额”预填并锁定精确金额（用户需手动输入，容易输错导致 `amount_mismatch`）。
   - **因此采用固定档位方案**：按价位在爱发电后台建 10 个固定金额方案，两站同价档位共用同一个方案（靠 `custom_order_id` 区分站点与档位），全部方案集中写入一个 JSON 环境变量 `AFDIAN_PLANS`。

2. **Webhook 回调规范**：
   - 爱发电一个账号仅允许填一个 Webhook URL，两站统一使用总入口：
     **`https://x4m.cc.cd/api/pay/webhook`**
   - 回调 JSON：`data.order.out_trade_no`（爱发电单号）、`data.order.custom_order_id`（本站订单号）；服务端处理后必须返回 HTTP 200 `{"ec": 200, "em": ""}`。
   - **跨站发码**：收到回调后先向爱发电 `query-order` 反查真伪，再按 `pay_orders` 表中该订单自身的 `site` 字段发码或原码升级，考证站的订单也会由该总入口自动完成发码。

3. **OpenAPI `query-order` 签名规范**：
   - 接口：`POST https://afdian.com/api/open/query-order`
   - 签名：`md5(token + "params" + params + "ts" + ts + "user_id" + user_id)`（纯 JS `md5Hex` 已通过 RFC 1321 标准向量 `""` 与 `"abc"` 校验）
   - `status === 2` 表示已支付，实付金额取 `total_amount`（元转分后与订单 `amount_cents` 严格比对，实付 < 应付标记 `amount_mismatch` 不发码）。

---

## 二、需要建的 10 个爱发电方案（两站共用）

| `AFDIAN_PLANS` 键（分） | 金额（元） | 用途 |
|---:|---:|---|
| `1990` | ¥19.9 | 30 天体验月卡（考证 / 中考共用，2 台设备） |
| `3000` | ¥30 | 考证月卡补差价升永久（分享价） |
| `4000` | ¥40 | 考证月卡补差价升永久（原价） |
| `4990` | ¥49.9 | 考证永久版（分享价，服务端校验 6 位分享验证码） |
| `5990` | ¥59.9 | 考证永久版（原价） |
| `6000` | ¥60 | 中考月卡补差价升永久（分享价） |
| `7990` | ¥79.9 | 中考永久版（分享价，服务端校验 6 位分享验证码） |
| `8000` | ¥80 | 中考月卡补差价升永久（原价） |
| `9990` | ¥99.9 | 中考永久版（原价） |
| `13980` | ¥139.8 | 双题库套餐（考证 + 中考永久，两站共用） |

> 注：3 人拼团（¥59.9/人）与拼团补差（¥40）不开放直付，继续走私信。

---

## 三、Cloudflare Pages 环境变量

在两个 Pages 项目（`xiaosimen` 与 `zhongjikuaiji`）的 **Settings → Environment variables（Production）** 配置相同的 4 个变量：

- `PAY_PROVIDER` = `afdian`
- `AFDIAN_USER_ID` = 爱发电开发者后台（`afdian.com/dashboard/dev`）的 `user_id`
- `AFDIAN_TOKEN` = 爱发电开发者后台的 API Token（建议设为 Secret）
- `AFDIAN_PLANS` = 价位映射 JSON（键为金额分，值为 `plan_id` 或完整 `https://afdian.com/order/create?...` 链接），示例：
  ```json
  {"1990":"<plan_id>","3000":"<plan_id>","4000":"<plan_id>","4990":"<plan_id>","5990":"<plan_id>","6000":"<plan_id>","7990":"<plan_id>","8000":"<plan_id>","9990":"<plan_id>","13980":"<plan_id>"}
  ```

---

## 四、闭环与安全机制

- **幂等防重发**：`pay_orders.provider_order_id` 唯一索引 + `UPDATE ... WHERE status='pending'` 原子抢占，并发回调/轮询/后台补发绝不重复发码。
- **漏单兜底**：前端轮询 `/api/pay/status` 若订单仍为 `pending` 且距上次主动查单超过 15 秒，自动调用 `query-order` 拉取最近订单按 `custom_order_id` 匹配并走同一发码流程。
- **防冒用**：下单时种 `HttpOnly` Cookie `elx_pay_owner`，仅原浏览器可查询并自动解锁，反复轮询不重复占设备名额。
- **后台管理**：`https://tinawin.cc.cd/admin` → 「💳 直付订单」可查看最近 100 笔两站直付单，并支持按爱发电单号查询或一键幂等补发。

## 五、爱发电订单号自助领码（2026-12-03 补）
- 买家付款后本页没解锁（换了浏览器、或直接在爱发电主页下单），可点「已付款没解锁？用订单号领取」，粘贴爱发电「我的订单」里的订单号，接口 `POST /api/pay/claim` 反查已付后发码并解锁当前浏览器。
- 没带本站订单号的主页订单按实付金额匹配本站月卡/永久/套餐；分享价、补差价金额不自助发，提示私信，站长在 admin「💳 直付订单」按爱发电单号处理。

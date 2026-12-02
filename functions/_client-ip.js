// 真实访客 IP 识别（两个题库共用，文件内容保持一致）。
// 仅当回源请求头 X-EO-Origin-Secret 与 env.EO_ORIGIN_SECRET 常量时间匹配（且非空）时，
// 才信任 EdgeOne 传入的 EO-Connecting-IP；否则一律回退到 CF-Connecting-IP。

const encoder = new TextEncoder();

function constantTimeEqual(a, b) {
  const bytesA = encoder.encode(a);
  const bytesB = encoder.encode(b);
  const len = Math.max(bytesA.length, bytesB.length);
  let diff = bytesA.length ^ bytesB.length;
  for (let i = 0; i < len; i += 1) {
    diff |= (bytesA[i] || 0) ^ (bytesB[i] || 0);
  }
  return diff === 0;
}

export function clientIp(request, env) {
  const expected = typeof env?.EO_ORIGIN_SECRET === "string" ? env.EO_ORIGIN_SECRET : "";
  const provided = request.headers.get("X-EO-Origin-Secret") || "";
  if (expected.length > 0 && provided.length > 0 && constantTimeEqual(provided, expected)) {
    const eoIp = (request.headers.get("EO-Connecting-IP") || "").trim();
    if (eoIp) return eoIp;
  }
  return (request.headers.get("CF-Connecting-IP") || "").trim();
}

'use strict';

(() => {
  const site = 'https://x4m.cc.cd/';

  function html() {
    return `<div class="print-tip">
      <p><strong>📱 手机端打印小贴士</strong>　用系统浏览器点「打印」→「存为 PDF」，发到微信后用连接打印机的电脑打印。也可直接在电脑打开本站，完整版支持手机、平板、电脑 3 台设备共用。</p>
      <button type="button" class="btn text-button" data-print-copy>复制本站网址发电脑</button>
      <span class="print-tip-status" role="status"></span>
    </div>`;
  }

  document.addEventListener('click', async event => {
    const button = event.target.closest('[data-print-copy]');
    if (!button) return;
    const status = button.parentElement.querySelector('.print-tip-status');
    try {
      await navigator.clipboard.writeText(site);
      status.textContent = '已复制，可发到微信。';
    } catch {
      const input = document.createElement('input');
      input.type = 'url';
      input.readOnly = true;
      input.value = site;
      input.setAttribute('aria-label', '本站网址');
      status.replaceChildren('可手动复制：', input);
      input.focus({ preventScroll: true });
      input.select();
    }
  });

  window.X4MPrintHelp = { html };
})();

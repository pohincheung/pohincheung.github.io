// 仅用于股价与搜索指数一文。若脚本不可用，文章里的原图链接仍能打开。
import observations from './dates.js?v=sector-212';

const charts = Array.from(document.querySelectorAll('.peak-grid a'));
const entries = new Map();
for (const link of charts) {
  const key = link.pathname.split('/').pop().replace(/\.svg$/, '');
  if (!observations[key] || entries.has(key)) continue;
  entries.set(key, { link, ...observations[key] });
}

function installViewer() {
  const dialog = document.createElement('dialog');
  if (typeof dialog.showModal !== 'function' || !entries.size) return;
  const items = [...entries.values()];
  dialog.id = 'peak-inspector';
  dialog.setAttribute('aria-labelledby', 'peak-inspector-title');
  dialog.innerHTML = `
    <div class="peak-toolbar">
      <button type="button" data-action="prev" aria-label="上一组">← 上一组</button>
      <span class="peak-counter"></span>
      <button type="button" data-action="next" aria-label="下一组">下一组 →</button>
      <button type="button" data-action="close" autofocus aria-label="关闭对照图">关闭</button>
    </div>
    <div class="peak-panel">
      <div class="peak-title" aria-live="polite" aria-atomic="true">
        <h2 id="peak-inspector-title"></h2>
        <p class="peak-outcome"></p>
      </div>
      <a class="peak-file" target="_blank" rel="noopener" aria-label="在新标签页打开高清图"><img alt="" width="680" height="434"></a>
      <p class="peak-key">实心圆为重合峰，空心圆为未重合峰。浅绿区域为已配对搜索峰的前后两个交易日。</p>
      <table aria-label="2026 年局部高点的日期及间隔">
        <thead><tr><th>搜索日</th><th>对齐交易日</th><th>收盘峰</th><th>相差交易日</th></tr></thead>
        <tbody></tbody>
      </table>
      <p class="peak-key">2026 年。休市日的搜索归入下一个交易日。正数表示股价较晚见顶，负数表示股价较早见顶。</p>
    </div>`;
  document.body.append(dialog);
  const el = selector => dialog.querySelector(selector);
  let index = 0;
  function render(position) {
    index = (position + items.length) % items.length;
    const { link, dates, code, group, low, relative, keep } = items[index];
    const title = link.querySelector('span').textContent;
    el('.peak-counter').textContent = (index + 1) + ' / ' + items.length;
    el('#peak-inspector-title').textContent = title + '  ·  ' + code;
    const stats = [group, '重合 ' + link.querySelector('b').textContent,
      '去掉最大峰后 ' + keep + '/' + (dates.length - 1), '低点 ' + low + ' 次'];
    if (relative !== null) stats.push('相对行业 ' + relative + ' 次');
    el('.peak-outcome').textContent = stats.join(' · ');
    el('.peak-file').href = link.href;
    el('img').src = link.href;
    el('img').alt = title + ' 搜索高点与收盘高点对照';
    const rows = dates.map(([search, session, price, lag]) => {
      const row = document.createElement('tr');
      if (price === null) row.className = 'peak-miss';
      const diff = lag === null ? '—' : lag > 0 ? '+' + lag : lag === 0 ? '同日' : lag;
      for (const value of [search, session, price ?? '未重合', diff]) {
        row.insertCell().textContent = value;
      }
      return row;
    });
    el('tbody').replaceChildren(...rows);
    dialog.scrollTop = 0;
  }

  for (const link of charts) {
    const i = items.findIndex(item => item.link.href === link.href);
    if (i < 0) continue;
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.altKey || event.shiftKey || event.metaKey || event.button !== 0) return;
      event.preventDefault();
      render(i);
      dialog.showModal();
    });
  }
  el('[data-action="close"]').addEventListener('click', () => dialog.close());
  el('[data-action="prev"]').addEventListener('click', () => render(index - 1));
  el('[data-action="next"]').addEventListener('click', () => render(index + 1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') render(index - 1);
    if (event.key === 'ArrowRight') render(index + 1);
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const { left, top, right, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
  });
}
installViewer();

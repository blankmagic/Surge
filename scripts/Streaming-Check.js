// 流媒体解锁面板：检测 Netflix / Disney+ / YouTube 当前出口地区
const policy = ($argument || 'Proxy').trim();
function check(name, url, parse) {
  return new Promise((resolve) => {
    $httpClient.get({ url, timeout: 8, policy, headers: { 'User-Agent': 'Mozilla/5.0' } }, (e, r, d) => {
      if (e || !r) return resolve(`${name}: 检测失败`);
      try { resolve(`${name}: ${parse(r, d || '')}`); }
      catch (_) { resolve(`${name}: 无法判断`); }
    });
  });
}
(async () => {
  const results = await Promise.all([
    check('Netflix', 'https://www.netflix.com/title/81280792', (r, d) => {
      if (r.status === 404) return '仅自制剧';
      const m = d.match(/"country":"([A-Z]{2})"/);
      return m ? `已解锁 (${m[1]})` : '已解锁';
    }),
    check('Disney+', 'https://www.disneyplus.com/', (r, d) => {
      const m = d.match(/"countryCode":"([A-Z]{2})"/) || d.match(/region[=:"\s]+([A-Z]{2})/);
      return r.status < 400 ? `可访问${m ? ' (' + m[1] + ')' : ''}` : '不可用';
    }),
    check('YouTube', 'https://www.youtube.com/premium', (r, d) => {
      const m = d.match(/"countryCode":"([A-Z]{2})"/);
      return m ? `地区 ${m[1]}` : '可访问';
    }),
  ]);
  $done({ title: `流媒体解锁 · ${policy}`, content: results.join('\n'), style: 'info' });
})().catch(() => $done({ title: '流媒体解锁', content: '检测失败', style: 'error' }));

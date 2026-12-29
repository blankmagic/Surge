// DNS 解析面板：对比阿里 DoH 与 Cloudflare DoH 的解析结果
const domain = ($argument || 'www.google.com').trim();
function query(url) {
  return new Promise((resolve) => {
    $httpClient.get({ url, headers: { accept: 'application/dns-json' }, timeout: 5 }, (e, r, d) => {
      if (e) return resolve(null);
      try {
        const j = JSON.parse(d);
        const ips = [...new Set((j.Answer || []).filter(a => a.type === 1).map(a => a.data))].sort();
        resolve(ips);
      } catch (_) { resolve(null); }
    });
  });
}
(async () => {
  const [ali, cf] = await Promise.all([
    query(`https://dns.alidns.com/resolve?name=${domain}&type=A`),
    query(`https://cloudflare-dns.com/dns-query?name=${domain}&type=A`),
  ]);
  const fmt = (ips) => ips === null ? '查询失败' : (ips.length ? ips.join(', ') : '无 A 记录');
  const overlap = ali && cf && ali.some(ip => cf.includes(ip));
  const note = (!ali || !cf)
    ? '有一边查询失败，先看网络或代理'
    : overlap
      ? '两边有共同 IP，解析正常'
      : '两边 IP 无重叠，可能是 CDN 就近调度，不一定是污染';
  $done({
    title: `DNS 解析 · ${domain}`,
    content: `阿里 DoH: ${fmt(ali)}\nCloudflare: ${fmt(cf)}\n${note}`,
    style: overlap ? 'good' : 'info',
  });
})().catch(() => $done({ title: 'DNS 解析', content: '检测失败', style: 'error' }));

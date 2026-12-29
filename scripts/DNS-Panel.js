// DNS 解析面板：对比阿里 DoH 与 Cloudflare DoH 的解析结果
const domain = ($argument || 'www.google.com').trim();
function query(url) {
  return new Promise((resolve) => {
    $httpClient.get({ url, headers: { accept: 'application/dns-json' }, timeout: 5 }, (e, r, d) => {
      if (e) return resolve('查询失败');
      try {
        const j = JSON.parse(d);
        const ips = (j.Answer || []).filter(a => a.type === 1).map(a => a.data);
        resolve(ips.length ? ips.join(', ') : '无 A 记录');
      } catch (_) { resolve('解析失败'); }
    });
  });
}
(async () => {
  const [ali, cf] = await Promise.all([
    query(`https://dns.alidns.com/resolve?name=${domain}&type=A`),
    query(`https://cloudflare-dns.com/dns-query?name=${domain}&type=A`),
  ]);
  const same = ali === cf;
  $done({
    title: `DNS 解析 · ${domain}`,
    content: `阿里 DoH: ${ali}\nCloudflare: ${cf}\n${same ? '结果一致' : '结果不一致，可能被污染或走不同出口'}`,
    style: same ? 'good' : 'alert',
  });
})();

// 订阅流量提醒：每日检查 subscription-userinfo，剩余低于阈值时通知
// $argument 格式：订阅地址|阈值GB，如 https://example.com/sub|10
const [url, thresholdGB] = ($argument || '').split('|');
const threshold = (parseFloat(thresholdGB) || 10) * 1024 ** 3;
if (!url || url.includes('example.com')) {
  $notification.post('订阅流量提醒', '未填写订阅地址', '请在模块参数中填写自己的订阅地址');
  $done();
} else {
  $httpClient.get({ url, headers: { 'User-Agent': 'Surge' }, timeout: 10 }, (e, r) => {
    if (e) { $done(); return; }
    const info = (r.headers && (r.headers['subscription-userinfo'] || r.headers['Subscription-Userinfo'])) || '';
    const get = (k) => { const m = info.match(new RegExp(k + '=(\\d+)')); return m ? +m[1] : 0; };
    const used = get('upload') + get('download');
    const total = get('total');
    const expire = get('expire');
    if (!total) { $done(); return; }
    const remain = total - used;
    const gb = (n) => (n / 1024 ** 3).toFixed(1) + ' GB';
    const expText = expire ? `，到期 ${new Date(expire * 1000).toLocaleDateString()}` : '';
    if (remain < threshold) {
      $notification.post('订阅流量不足', `剩余 ${gb(remain)} / 共 ${gb(total)}`, `已用 ${gb(used)}${expText}`);
    }
    $done();
  });
}

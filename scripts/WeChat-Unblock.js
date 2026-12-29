// 解除微信链接限制：从确认页请求参数提取目标链接，弹窗跳转
try {
  const reqUrl = $request.url || '';
  const q = reqUrl.split('?')[1] || '';
  const params = {};
  q.split('&').forEach((pair) => {
    const i = pair.indexOf('=');
    if (i > 0) params[pair.slice(0, i)] = decodeURIComponent(pair.slice(i + 1));
  });
  let target = params.url || params.target || params.redirect || '';
  if (!target) {
    const body = $response.body || '';
    const m = body.match(/"(?:url|target|redirect)"\s*:\s*"(https?:[^"]+)"/);
    if (m) target = m[1].replace(/\\\//g, '/');
  }
  if (target && /^https?:\/\//.test(target) && !/weixin110|security\.wechat|wxqcloud/.test(target)) {
    $notification.post('微信链接', '点击打开目标链接', target, { action: 'open-url', url: target });
  }
} catch (_) {}
$done({});

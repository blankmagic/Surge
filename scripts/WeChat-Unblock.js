// 解除微信链接限制：提取目标链接，弹窗跳转，跳过中间确认页
try {
  const body = $response.body || '';
  const m = body.match(/https?:\\?\/\\?\/[^\s"'<>]+/g) || [];
  const target = m.map(s => s.replace(/\\\//g, '/')).find(u => !/weixin110|security\.wechat/.test(u));
  if (target) {
    $notification.post('微信链接', '点击打开目标链接', target, { action: 'open-url', url: target });
  }
} catch (_) {}
$done({});

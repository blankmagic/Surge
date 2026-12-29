// 解除微信链接限制：解析确认页 cgiData 提取目标链接，弹窗跳转
try {
  const body = $response.body || '';
  let target = '';
  const m = body.match(/var cgiData = ([\s\S]*?);\s*<\/script>/);
  if (m) {
    const data = JSON.parse(m[1].replace(/\\/g, ''));
    const find = (o) => {
      if (!o || typeof o !== 'object' || target) return;
      for (const k of Object.keys(o)) {
        const v = o[k];
        if (typeof v === 'string' && /^https?:\/\//.test(v) && !/weixin110|security\.wechat|wxqcloud/.test(v)) { target = v; return; }
        find(v);
      }
    };
    find(data);
  }
  if (target) {
    $notification.post('微信链接', '点击打开目标链接', target, { action: 'open-url', url: target });
  }
} catch (_) {}
$done({});

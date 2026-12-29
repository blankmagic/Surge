// 网络变化通知：SSID/蜂窝切换时通知，带本地 IP 与 DNS
const KEY = 'network-notify-last';
const ssid = ($network.wifi && $network.wifi.ssid) || '';
const current = ssid || 'cellular';
const last = $persistentStore.read(KEY);
if (last !== current) {
  $persistentStore.write(current, KEY);
  const ip = ($network.v4 && $network.v4.primaryAddress) || '-';
  const dns = ($network.dns || []).join(', ') || '-';
  const title = ssid ? `已连接 Wi-Fi：${ssid}` : '已切换到蜂窝网络';
  $notification.post(title, `本地 IP：${ip}`, `DNS：${dns}`);
}
$done();

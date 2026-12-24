<div align="center">

# Surge <img src="https://raw.githubusercontent.com/blankmagic/blankmagic/main/IMG/github-hi.gif" width="28px" alt="hi">

**个人自用的 Surge 配置、规则集与模块**

*Surge is a networking toolbox for iOS and macOS.*

[![Stars](https://img.shields.io/github/stars/blankmagic/Surge?style=flat-square&logo=github)](https://github.com/blankmagic/Surge/stargazers)
[![Forks](https://img.shields.io/github/forks/blankmagic/Surge?style=flat-square&logo=github)](https://github.com/blankmagic/Surge/network/members)
[![Last Commit](https://img.shields.io/github/last-commit/blankmagic/Surge?style=flat-square&logo=github)](https://github.com/blankmagic/Surge/commits/main)
[![License: CC BY-NC-SA 4.0](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey?style=flat-square)](http://creativecommons.org/licenses/by-nc-sa/4.0/)

📖 [使用文档](https://www.notion.so/maicoo/Surge-bf22101efe66497582ea937ddc750246) · 💬 [Telegram 频道](https://t.me/Surge_classroom)

> ⚠️ **For pure self-use.** 使用前请先阅读上方文档，配置中的订阅地址与密钥需替换为自己的。

</div>

---

## 📥 配置文件

从以下 URL 下载完整配置，在 Surge 中通过「从 URL 下载配置」导入：

```
https://blankmagic.github.io/Surge/Profile.conf
```

配置包含地区智能组（香港 / 日本 / 美国 / 新加坡 / 台湾 / 韩国）、AI / Netflix / Twitter / Telegram / Apple 等应用分流组、广告拦截与国内直连规则。

## 🧩 规则集

位于 [`rule/`](rule/) 目录，可在任意配置中以 `RULE-SET` 引用：

```ini
RULE-SET,https://blankmagic.github.io/Surge/rule/AI.list,AI
```

| 规则集 | 说明 |
| --- | --- |
| [AI.list](https://blankmagic.github.io/Surge/rule/AI.list) | OpenAI、Claude、Gemini、Grok、Muse / Meta AI 等 AI 服务 |
| [Apple.list](https://blankmagic.github.io/Surge/rule/Apple.list) | Apple 相关域名 |
| [Apple_Intelligence.list](https://blankmagic.github.io/Surge/rule/Apple_Intelligence.list) | Apple Intelligence |
| [Netflix.list](https://blankmagic.github.io/Surge/rule/Netflix.list) | Netflix |
| [Telegram.list](https://blankmagic.github.io/Surge/rule/Telegram.list) | Telegram |
| [Twitter.list](https://blankmagic.github.io/Surge/rule/Twitter.list) | Twitter / X |
| [NRC.list](https://blankmagic.github.io/Surge/rule/NRC.list) | NRC |
| [amemv.list](https://blankmagic.github.io/Surge/rule/amemv.list) | 抖音 |
| [blocked.list](https://blankmagic.github.io/Surge/rule/blocked.list) | 被墙域名（走代理） |
| [domestic.list](https://blankmagic.github.io/Surge/rule/domestic.list) | 国内域名（直连） |
| [lan.list](https://blankmagic.github.io/Surge/rule/lan.list) | 局域网 / 本地 |
| [privacy.list](https://blankmagic.github.io/Surge/rule/privacy.list) | 隐私保护 / 遥测拦截 |

## 🔧 模块

位于 [`module/`](module/) 目录，详见 [module/README.md](module/README.md)：

| 模块 | 说明 |
| --- | --- |
| [GameMode.sgmodule](module/GameMode.sgmodule) | 游戏模式 |
| [GithubPrivate.sgmodule](module/GithubPrivate.sgmodule) | GitHub 私有仓库 |
| [Hide-VPN-Icon.sgmodule](module/Hide-VPN-Icon.sgmodule) | 隐藏 VPN 图标 |
| [MITM All.sgmodule](module/MITM%20All.sgmodule) | MITM 全部域名 |
| [Old-iPA-Downloader.sgmodule](module/Old-iPA-Downloader.sgmodule) | 旧版 IPA 下载 |
| [Outbound Mode.sgmodule](module/Outbound%20Mode.sgmodule) | 出站模式 |
| [WiFi-Assist.sgmodule](module/WiFi-Assist.sgmodule) | Wi-Fi 助理 |
| [Wikiwand.sgmodule](module/Wikiwand.sgmodule) | Wikiwand 跳转 |
| [compatibility-mode.sgmodule](module/compatibility-mode.sgmodule) | 兼容模式 |
| [dns.sgmodule](module/dns.sgmodule) | DNS |
| [historical price.sgmodule](module/historical%20price.sgmodule) | 历史价格 |

`MapLocal/` 目录存放 Map Local 用的空白响应文件（`blank.gif`、`blank.txt`、`blank-array.json`、`blank-dict.json`）。

## 📝 说明

### 关于 IPv6

默认不开启 IPv6。如需开启，可在「更多设置」中打开「IPv6 支持」，或在文本配置中将 `ipv6 = false` 改为 `ipv6 = true`。

### 关于 DNS

- 若所用网络没有 DNS 劫持问题，配置为使用系统 DNS 并追加公共 DNS；若存在劫持问题，则仅使用公共 DNS。
  > 如部分运营商劫持海外正常网站至反诈页面（据目前反馈它们没有抢答公共 DNS），可以在「DNS 设置」中选择「使用自定义 DNS 服务器」，或在文本配置中将 `dns-server =` 中的 `system` 移除。
- 不建议使用海外 DNS（包括 119.28.28.28）：如 `1.1.1.1` 解析哔哩哔哩返回的是香港 CDN，此时再指定规则直连没有意义。
- 非必要不建议使用 DoH。
  > 「必要」指的是如中国移动这种抢答公共 DNS 的运营商。

## 🔗 Surge 官方资源

<details>
<summary>展开查看</summary>

Surge documentation, along with technical details and guidelines.

- [Website](https://nssurge.com/)
- [Manual](http://manual.nssurge.com/)
- [Understanding Surge](https://manual.nssurge.com/book/understanding-surge/cn/)
- [FAQ](https://nssurge.com/support)
- [Community](https://community.nssurge.com/)

</details>

## 🙏 特别感谢

<details>
<summary>The author list</summary>

- [DivineEngine](https://github.com/DivineEngine/Profiles/tree/master/Surge)
- [Peng-YM](https://github.com/Peng-YM/Sub-Store/tree/master/config)
- [Lãng Khách](https://github.com/langkhach270389/Surge-LK/tree/main)
- [NobyDa](https://github.com/NobyDa/Script/tree/master)
- [Choler](https://github.com/Choler/Surge)
- [Yichahucha](https://github.com/yichahucha/surge/tree/master)
- [Chavyleung](https://github.com/chavyleung/scripts)

</details>

---

<div align="center">

<a rel="license" href="http://creativecommons.org/licenses/by-nc-sa/4.0/"><img alt="Creative Commons License" style="border-width:0" src="https://i.creativecommons.org/l/by-nc-sa/4.0/80x15.png" /></a>

This work is licensed under a <a rel="license" href="http://creativecommons.org/licenses/by-nc-sa/4.0/">Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License</a>.

</div>

![header](https://capsule-render.vercel.app/api?type=waving&color=gradient&height=260&section=header&text=Surge&fontSize=90&animation=fadeIn&fontAlignY=38&desc=%E4%B8%AA%E4%BA%BA%E8%87%AA%E7%94%A8%E7%9A%84%20Surge%20%E9%85%8D%E7%BD%AE%E4%B8%8E%E8%A7%84%E5%88%99%E9%9B%86&descAlignY=58&descAlign=62)

<div align="center" markdown="1">

*Surge is a networking toolbox for iOS and macOS.*

[![Stars](https://img.shields.io/github/stars/blankmagic/Surge)](https://github.com/blankmagic/Surge/stargazers)
[![Forks](https://img.shields.io/github/forks/blankmagic/Surge)](https://github.com/blankmagic/Surge/network/members)
[![Last Commit](https://img.shields.io/github/last-commit/blankmagic/Surge)](https://github.com/blankmagic/Surge/commits/main)
[![License: CC BY-NC-SA 4.0](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey)](http://creativecommons.org/licenses/by-nc-sa/4.0/)

📖 [理解 Surge](https://manual.nssurge.com/book/understanding-surge/cn/) · 💬 [Telegram 频道](https://t.me/Surge_classroom)

> ⚠️ **For personal use only.** 使用前请先阅读 Surge 官方中文指引，配置中的订阅地址与密钥需替换为自己的。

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
| [NRC.list](https://blankmagic.github.io/Surge/rule/NRC.list) | Nike Run Club |
| [amemv.list](https://blankmagic.github.io/Surge/rule/amemv.list) | 抖音 |
| [blocked.list](https://blankmagic.github.io/Surge/rule/blocked.list) | 被墙域名（走代理） |
| [domestic.list](https://blankmagic.github.io/Surge/rule/domestic.list) | 国内域名（直连） |
| [lan.list](https://blankmagic.github.io/Surge/rule/lan.list) | 局域网 / 本地 |
| [privacy.list](https://blankmagic.github.io/Surge/rule/privacy.list) | 隐私保护 / 遥测拦截 |


## 🔗 Surge 官方资源

<details>
<summary>展开查看</summary>

Official Surge documentation, technical details, and guidelines.

- [Website](https://nssurge.com/)
- [Manual](http://manual.nssurge.com/)
- [Understanding Surge](https://manual.nssurge.com/book/understanding-surge/cn/)
- [FAQ](https://nssurge.com/support)
- [Community](https://community.nssurge.com/)

</details>

## 🙏 特别感谢

<details>
<summary>作者名单</summary>

- [DivineEngine](https://github.com/DivineEngine/Profiles/tree/master/Surge)
- [Peng-YM](https://github.com/Peng-YM/Sub-Store/tree/master/config)
- [Lãng Khách](https://github.com/langkhach270389/Surge-LK/tree/main)
- [NobyDa](https://github.com/NobyDa/Script/tree/master)
- [Choler](https://github.com/Choler/Surge)
- [Yichahucha](https://github.com/yichahucha/surge/tree/master)
- [Chavyleung](https://github.com/chavyleung/scripts)

</details>

---

<div align="center" markdown="1">

<a rel="license" href="http://creativecommons.org/licenses/by-nc-sa/4.0/"><img alt="Creative Commons License" style="border-width:0" src="https://i.creativecommons.org/l/by-nc-sa/4.0/80x15.png" /></a>

This work is licensed under a <a rel="license" href="http://creativecommons.org/licenses/by-nc-sa/4.0/">Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License</a>.

</div>

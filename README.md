# Angelina Blog

[阅读博客](https://angelina421.github.io/Angelina_Blog/) · [English](https://angelina421.github.io/Angelina_Blog/en/) · [Linux 入门](https://angelina421.github.io/Angelina_Blog/notes/) · [SerialFlow 演示](https://angelina421.github.io/Angelina_Blog/projects/serialflow/)

你好，我是 Angelina。我在这里整理 Linux 学习笔记，记录自己做的工程，也写下一些学习与生活中的想法。

## SerialFlow

SerialFlow 是我为 Windows 开发的串口与网络调试工具。现代化界面将多路终端、工作流画布和示波器放在同一窗口。拖入内置插件，连线就能完成解析、运算和绘图。常用配置还可以做成 JSON 预设，在不同项目间复用。

[![SerialFlow 工作流与实时温度曲线](site/src/assets/serialflow/workflow.png)](https://angelina421.github.io/Angelina_Blog/projects/serialflow/)

在[交互演示](https://angelina421.github.io/Angelina_Blog/projects/serialflow/)里，把模拟信号从 1 Hz 切到 4 Hz，看看两秒内的波峰数量和周期怎样变化。整个演示在浏览器里运行，无需接入设备。

[查看 SerialFlow 源码](https://github.com/angelina421/SerialFlow) · [下载 Windows 版](https://github.com/angelina421/SerialFlow/releases) · [English demo](https://angelina421.github.io/Angelina_Blog/en/projects/serialflow/)

## Linux 入门

[五篇中文笔记](https://angelina421.github.io/Angelina_Blog/notes/)按实际操作顺序编排，从安装 Linux、使用 Shell、与 Windows 交换文件，到理解文件系统和配置网络。网站导航和 SerialFlow 页面提供中英文版本。

## 本地开发

本站使用 Astro 和 [AstroSage](https://github.com/chintak/astro-sage)，支持明暗主题、响应式布局和 Pagefind 站内搜索。建议使用与发布环境一致的 Node.js 24，在仓库根目录运行以下命令。

```bash
npm ci
npm run dev
```

| 位置 | 内容 |
| --- | --- |
| [site/src/content](site/src/content/) | Markdown 笔记、工程介绍与关于页面 |
| [site/src/components](site/src/components/) | 首页、工程列表与 SerialFlow 交互演示 |
| [site/src/components/home](site/src/components/home/) | 首页互动图、塔罗牌和主题小猫 |
| [site/src/lib](site/src/lib/) | 图谱布局、曲线计算、互动状态和双语牌义 |
| [site/sage.config.ts](site/sage.config.ts) | 站点信息、语言与主题配置 |
| [theme](theme/) | 本地维护的 AstroSage 主题 |

新增项目、随笔或译文时可参考[内容目录说明](site/src/content/entries/_README.md)。更新笔记时同步修改 `modDatetime`，知识页按此日期排序。

## 发布到 GitHub Pages

推送到 `main` 后，[发布工作流](.github/workflows/pages.yml) 自动构建静态页面和搜索索引，检查站内链接与资源，再将 `site/dist/` 发布到 [angelina421.github.io/Angelina_Blog/](https://angelina421.github.io/Angelina_Blog/)。

在 PowerShell 中可用以下命令复现项目子路径下的构建与检查。

```powershell
$env:BLOG_SITE_URL = "https://angelina421.github.io/"
$env:BLOG_BASE_PATH = "/Angelina_Blog"
npm run build
npm run check
```

## 图片与主题

SerialFlow 图标和界面截图来自我的 [SerialFlow 工程](https://github.com/angelina421/SerialFlow)。

首页摄影图片来自 Unsplash：[Amal K Raju](https://unsplash.com/photos/abstract-architectural-lines-with-light-and-shadow-qaO04vmpMd8)、[Ivona Rož](https://unsplash.com/photos/books-sit-open-on-a-desk-illuminated-by-light-qPQX5q6Su5w)、[Lazar Stankovic](https://unsplash.com/photos/laptop-screen-with-system-monitoring-terminal-d8o0hJ1NZ1c)、[Alexandre Debiève](https://unsplash.com/photos/macro-photography-of-black-circuit-board-FO7JIlwjOtU) 和 [Priscilla Du Preez](https://unsplash.com/photos/a-cup-of-coffee-and-a-notebook-on-a-table-CeW--PHwpGc)。图片已放在项目中，页面不依赖外部图片链接。

AstroSage 主题的原始 MIT 许可声明保留在 [LICENSE](LICENSE) 和 [theme/LICENSE](theme/LICENSE) 中。

# 小沨网络

[2sb.org](https://2sb.org/) · [软件下载](https://2sb.org/packages/) · [心爱的](https://www.xinai.de/) · [AllNotes](https://2sb.org/allnotes/) · [同步与备份图解](https://2sb.org/allnotes/rclone/) · [Buy Me a Coffee](https://buymeacoffee.com/logdns)

独立软件作品与下载。首页按编辑顺序展示 imyemail、newtofile、Win-XinAi-De-Tools、AllNotes、downmygo 和 Velarouter。各项目授权以对应仓库为准。

## 开发与发布

Node.js 22.13+、React 18、Vite 8。执行 `npm ci`、`npm run dev` 本地开发；`npm run build` 生成多页 HTML、站点地图及 GitHub 快照并校验链接；`npm run preview` 检查静态站点。

- 维护 [src/projects.json](src/projects.json)：顺序即展示顺序。截图放 public/assets/shots，提供真实宽高、双语说明及可用的兜底版本。imyemail 使用其主页中的产品示意图。
- 主导航仅放首页、项目、关于、心爱的和 GitHub。首页项目卡片优先前往独立官网，否则前往本站产品页。「软件下载」从项目区和页脚进入。本站产品页使用 /newtofile/、/win-xinai-de-tools/、/allnotes/，兼容旧的 /packages/ 路径和项目名大小写。已有独立站点的项目保留 /packages/ 下的介绍页，不覆盖其他仓库已托管的项目站点。更新 AllNotes 时，同步核对兜底版本、文件命名、签名和平台边界。下载页跟随 GitHub Latest，八个用户包、SHA256SUMS、BUILD.txt、签名更新清单与 Windows 免安装版更新用 EXE 全部上传后才采用新版本。后两项供应用内更新使用，不作为手动安装入口。
- [scripts/snapshot.mjs](scripts/snapshot.mjs) 仅查询目录中的公开项目。GitHub 限流时仍生成网站。浏览器只在 Packages 手动刷新时向 GitHub 请求更新；语言和外观偏好留在本机。静态内容与下载不依赖脚本执行。
- GitHub Pages 在推送 main、每天 UTC 03:00 或手动触发 Actions 时发布 dist/。不要将 GitHub 令牌写入客户端、静态文件或日志。
- 首页原创海岸插画提供日夜两种模式，站点没有引用第三方字体或支付脚本。项目展示参考 [Simplefolio](https://github.com/cobiwave/simplefolio) 和 [Portfolio Template](https://github.com/nisarhassan12/portfolio-template) 的简洁布局与无障碍导航，软件页参考 [Notes](https://github.com/nuttyartist/notes) 的产品截图和下载分区。

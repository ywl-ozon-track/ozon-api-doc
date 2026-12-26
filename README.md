# Ozon / Lotmi 开发者 API 文档镜像站 (OpenAPI 3.0)

[![GitHub Pages Deployment](https://github.com/ywl-ozon-track/ozon-api-doc/actions/workflows/deploy-pages.yml/badge.svg)](https://ywl-ozon-track.github.io/ozon-api-doc/)
[![API Sync & PR Bot](https://github.com/ywl-ozon-track/ozon-api-doc/actions/workflows/cron-sync-pr.yml/badge.svg)](https://github.com/ywl-ozon-track/ozon-api-doc/actions/workflows/cron-sync-pr.yml)
[![Node.js Version](https://img.shields.io/badge/Node.js-%3E%3D20-green?logo=node.js)](https://nodejs.org/)
[![VitePress](https://img.shields.io/badge/VitePress-v1.6-646CFF?logo=vitepress)](https://vitepress.dev/)
[![Vue 3](https://img.shields.io/badge/Vue-3.5-4FC08D?logo=vue.js)](https://vuejs.org/)
[![OpenAPI 3.0](https://img.shields.io/badge/OpenAPI-3.0-6BA539?logo=openapi-initiative)](https://www.openapis.org/)

> 🚀 **在线镜像访问入口**: [https://ywl-ozon-track.github.io/ozon-api-doc/](https://ywl-ozon-track.github.io/ozon-api-doc/)

社区维护的 Seller API 与 Performance API 文档，支持中文、俄语和英语。右上角可以切换 Ozon / Lotmi 外观和卖家入口，浏览器会记住选择。两者共用同一套规范，切换不会修改示例中的请求地址、语言或深浅色偏好。绿色 L 是本站设计的主题图标，并非官方商标文件。

---

## 📸 界面预览 (UI Preview)

![Ozon API 镜像站现代化界面预览](./preview/preview.png)

---

## 🌟 核心特色

1. **纯 VitePress 原生矩阵静态化 (SSG)**：
   - 告别传统 iframe 嵌套与重型外部运行时，将 530+ 个接口端点编译为轻量独立 Markdown 页面，页面进入毫秒级秒开时代；
   - 彻底根除滚动条穿透、移动端卡顿，完美适配深浅色主题自适应。

2. **默认中文适配与多语言原生切换 (ZH / RU / EN)**：
   - **默认中文 (zh-CN)**：面向跨境卖家优化，60+ 业务模块与高频操作精准本地化对齐；
   - **俄语原版 (ru-RU)**：100% 忠实保留 Ozon 官方原厂定义与说明；
   - **英语版 (en-US)**：为国际化开发者提供标准规范索引；
   - 支持顶栏下拉菜单一键跨语言无缝穿透。

3. **原生离线毫秒级全文检索 (Local Minisearch)**：
   - 集成高性能本地搜索引擎，支持接口路径（如 `/v1/roles`、`/v1/product/import-prices`）、HTTP 方法、参数名与中文/俄文字段的即打即搜。

4. **GitHub Actions 每日对账 Bot (PR 审批驱动)**：
   - 每天 UTC 04:00 检查 [MissiaL/ozon-api 快照](https://github.com/MissiaL/ozon-api/tree/main/references)。首页日期来自规范的 `x-source.checked_at`，不是巡检日期。超过 30 天会在 Actions 中提醒。
   - 无变化时跳过构建和建 PR。有变化时运行 `npm run generate` 和 `npm run build:pages`，将结果推送到按规范版本命名的审阅分支。如果组织禁止自动建 PR，请从运行摘要中的链接手动创建。只有合并到 main 才会发布变更。

---

## 🛠️ 本地开发与构建

```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发热更新服务
npm run docs:dev

# 3. 生成全量多语言文档并执行生产打包
npm run docs:build

# 4. 本地预览产物
npm run docs:preview
```

---

## 📄 官方文档溯源

- **Lotmi Seller API 中文入口**: [https://docs.lotmi.cn/api/seller/zh/](https://docs.lotmi.cn/api/seller/zh/)
- **Ozon Seller API 官方主站**: [https://docs.ozon.ru/api/seller/](https://docs.ozon.ru/api/seller/)
- **Ozon Performance API 官方主站**: [https://docs.ozon.ru/api/performance/](https://docs.ozon.ru/api/performance/)
- **Ozon 官方 OpenAPI 规范源**:
  - `https://docs.ozon.ru/api/seller/swagger.json`
  - `https://docs.ozon.ru/api/performance/swagger.json`

---

## ⚖️ 免责声明

本项目提供的规范数据来源于 Ozon 官方公开技术文档，仅供跨国跨境电商开发者学习、接口调试与对接参考。所有商标与官方接口版权归 Ozon 官方所有。

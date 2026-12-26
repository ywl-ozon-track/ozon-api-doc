# 更新记录

## 2026-12-27

- 顶栏可切换 Ozon 和 Lotmi 外观与卖家入口，记住本机选择。两者共用相同的接口数据和示例地址。
- 首页显示规范内的上游核对日期。它不同于本站最近一次巡检的时间。
- 每天 UTC 04:00（北京时间 12:00）计划检查 [上游快照](https://github.com/MissiaL/ozon-api/tree/main/references)。无变化时直接结束。若有变化，重新生成并构建三语文档，提交到审阅分支；组织限制自动建 PR 时，在[巡检记录](https://github.com/ywl-ozon-track/ozon-api-doc/actions/workflows/cron-sync-pr.yml)中提供手动创建链接。合并到 main 后才发布。

## 2026-11-25

上线中文、俄语和英语文档，包含 Seller API 和 Performance API。

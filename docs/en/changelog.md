# API Specification Changelog

- **2026-12-27**: Added Ozon and Lotmi themes and seller links. API hosts and data stay the same. The homepage shows the upstream check date.

[Daily checks](https://github.com/ywl-ozon-track/ozon-api-doc/actions/workflows/cron-sync-pr.yml) compare [upstream snapshots](https://github.com/MissiaL/ozon-api/tree/main/references) at 04:00 UTC. A change triggers regeneration and a build for review. If automatic PRs are disabled, the run summary links to the review branch. Only changes merged into main are published.

- **2026-11-25**: Architectural upgrade to pure VitePress with multi-language (ZH / RU / EN) support.
- **2026-11-24**: Initial specification import for Seller API (483 endpoints) and Performance API (48 endpoints).

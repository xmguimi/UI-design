# 来源与归属

本仓库是 [Bencho](https://bencho.dev) 免费区的本地资料镜像，用于自用项目取件与学习，不是 Bencho 的发行版，也不代表作者。

- 上游仓库：https://github.com/cabralorenzo/bencho
- 上游站点：https://bencho.dev
- 抓取时上游提交：`2702ce8f983519794a9268bb61abd8c282b66fa7`（2026-11-26，43 free blocks / 30 sounds）
- 抓取日期：2026-12-14
- 许可：MIT，全文见 `LICENSE`
- 作者：Lorenzo Cabra

## 改了什么

组件源码（`blocks/`、`sounds/`、`tokens.css`、`assets/`）与上游一致，未改动。

新增的部分：

- `playground/main.tsx`、`playground/gallery.css`：把上游的一面墙式 demo 换成带搜索、分组侧栏、单区块舞台、接入代码复制的中文画廊。
- `playground/registry.tsx`、`scripts/build-registry.mjs`：扫描 `blocks/` 自动生成索引。
- `README.md`：中文索引与使用说明；上游 README 原文保留在 `README.upstream.md`。

## 使用边界（摘自上游授权说明）

- 可以用在个人和商业项目里，不需要署名。
- 不能把这些区块原样打包成另一个组件库或套件去分发、售卖。
- Bencho 的名字和 logo 不在 MIT 授权范围内，不要用于衍生产品的标识。

如需在公开产品中使用，建议直接通过 shadcn registry 引入（`npx shadcn@latest add https://bencho.dev/r/<slug>.json`），或购买 Pro 支持作者。

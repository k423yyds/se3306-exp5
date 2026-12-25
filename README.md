# 实验五：TypeScript 与 Vitest 练习

《实验五 TypeScript 与 Vitest 练习》的本地落地：在一个 Vite + Vue 3 工程里完成 TS 类型标注、Vitest 单元/组件/接口 mock 测试、覆盖率自查、生产构建与 CI 流水线四阶段门禁。CI 由 `Verify` 工作流把关（install → test → typecheck → build），CD 由 `Deploy Pages` 工作流把 `dist/` 发布到 GitHub Pages。

## 线上地址

- 站点：https://k423yyds.github.io/se3306-exp5/
- 仓库：https://github.com/k423yyds/se3306-exp5
- 部署：推送到 `master` 后，`Deploy Pages` 自动执行测试与构建，再用 `actions/deploy-pages` 发布；生产构建的 `base` 为 `/se3306-exp5/`，开发与 `preview` 仍走站点根路径。

## 技术栈

- Vue 3.5（`<script setup lang="ts">` + 组合式 API）
- TypeScript 6（`vue-tsc --noEmit` 做类型检查）
- Vitest 4 + `@vue/test-utils` 2 + jsdom 26（单元 / 组件 / 接口 mock 测试）
- `@vitest/coverage-v8` 4（覆盖率自查）
- Vite 8（开发、构建与生产预览）

## 本地运行

```bash
pnpm install        # 安装依赖
pnpm dev            # 开发模式 http://localhost:5173
pnpm test           # 跑一次全部测试用例
pnpm typecheck      # vue-tsc 类型检查（无输出即通过）
pnpm coverage       # 跑测试并生成 v8 覆盖率报告
pnpm build          # 类型检查 + 生产构建到 dist/
pnpm preview        # 预览生产包 http://localhost:4173/se3306-exp5/
```

> 依赖 Node.js 22.18+ 或 24.12+ 与 pnpm。

## 练习与实现对照

| 指导书环节 | 实现位置 |
|---|---|
| Lab 1 类型基础（变量/数组/联合/函数/泛型） | `src/lab/lab1.ts` |
| Lab 2 数据模型与工具类型（Omit / Pick、过滤、排序） | `src/types.ts`、`src/lab/lab2.ts` |
| Lab 3 类型化组件（props 联合类型、withDefaults、emits 元组） | `src/components/MovieCard.vue` |
| Lab 4 综合小页面（类型共用、异步取数、无 any） | `src/components/MovieList.vue`、`src/App.vue` |
| T1 组件测试：渲染与事件 | `src/components/MovieCard.spec.ts`（3 例） |
| T2 组合式函数与类型契约 | `src/composables/useMovies.spec.ts`（3 例） |
| T3 接口 mock：成功态与失败态 | `src/components/MovieList.spec.ts`（2 例） |
| 构建打包：dist 产物、base、history 回退 | `vite.config.ts`、`pnpm build` / `pnpm preview` |
| CI 流水线：install → test → typecheck → build 门禁 | `.github/workflows/verify.yml` |
| CD 部署：构建产物发布到 GitHub Pages | `.github/workflows/deploy-pages.yml` |

## 页面清单

- `/` 观影清单：加载态 → 影片列表（5 部假片）→ 移除按钮；接口失败时显示错误提示。

## 说明

- 本地数据：`useMovies` 新增 / 删除后写回 `localStorage`（key：`movies`）；接口层 `fetchMovies()` 延迟 300ms 返回假数据，便于 T3 整体 mock；
- 测试选择器统一用 `data-test` 锚点，不依赖会调整的 class 名；
- 全程不使用 `any` 压报错；`@ts-expect-error` 那一行用于守住类型契约；
- 实验报告见 [`实验报告.md`](./实验报告.md)，AI 使用情况见 [`AI使用声明.md`](./AI使用声明.md)，代码自查见 [`ai-review.md`](./ai-review.md)；
- 公开仓库：https://github.com/k423yyds/se3306-exp5 。

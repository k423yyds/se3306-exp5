# AI 使用声明

本实验使用 AI 工具（豆包）辅助完成，遵循指导书的 AI 使用规范。现如实声明如下：

## 一、AI 使用范围

| 用途 | 具体内容 |
|---|---|
| 概念解释 | TypeScript 基本类型/联合类型/泛型/工具类型、Vue 3 `<script setup lang="ts">` 类型标注、组件 props 与 emits 类型、组合式函数、Vitest 三步骤与匹配器、`vi.mock` 接口替换、覆盖率报告、`base` 与 history 回退、CI 门禁流程等机制讲解 |
| 报错排查 | 反斜杠路径在终端输入时被吞（改用正斜杠）；组件标题断言文本拼接问题（标题与年份拆成两个 `span`）；`@ts-expect-error` 契约行需被 `vue-tsc` 检查到的配置取舍 |
| 代码生成 | TS Lab 1–2 落地代码、类型模型、组件 props/emits、三个测试文件（T1/T2/T3）、工程配置与流水线骨架按指导书关键代码组织方式生成，并在此基础上做界面整理 |
| 运行与验证 | 由本人在本机安装依赖、跑测试、类型检查、覆盖率、生产构建与预览，逐项自检并在本机 Edge 截图 |

## 二、使用 AI 生成整模块代码的清单

按指导书要求，列出 AI 生成（或大幅协助生成）的模块：

| 模块/文件 | 说明 |
|---|---|
| `src/types.ts` | `Movie` 模型与 `MovieDraft` / `MovieSummary` / `MovieSize` 派生类型 |
| `src/api/movies.ts` | 假数据接口层：300ms 延迟，返回影片列表，签名为 `Promise<Movie[]>` |
| `src/composables/useMovies.ts` | 组合式函数：`list` / `add` / `remove`，新增删除后写回 localStorage |
| `src/components/MovieCard.vue` | 类型化卡片：`Pick` 缩小 props、`withDefaults`、emits 元组写法 |
| `src/components/MovieList.vue` | 列表三态：loading / error / list，`onMounted` 取数 |
| `src/components/MovieCard.spec.ts` | T1 组件测试 3 例（渲染、事件、props 更新） |
| `src/composables/useMovies.spec.ts` | T2 组合式函数与类型契约 3 例（含 `@ts-expect-error`） |
| `src/components/MovieList.spec.ts` | T3 接口 mock 成功/失败 2 例 |
| `src/lab/lab1.ts`、`src/lab/lab2.ts` | Lab 1 类型基础、Lab 2 过滤与排序工具函数 |
| `src/App.vue`、`src/main.ts`、`src/assets/main.css` | 布局外壳、入口注册、全局样式 |
| 配置文件 | `package.json`、`vite.config.ts`、`vitest.config.ts`、`tsconfig*.json`、`env.d.ts`、`index.html`、`.gitignore` |
| `.github/workflows/verify.yml` | CI 四阶段门禁流水线（install → test → typecheck → build） |
| `README.md`、`实验报告.md`、`ai-review.md`、本声明 | AI 起草 + 本人校对，截图与命令输出均来自实际运行 |

## 三、本人自行完成的工作

- 环境安装与配置：Node.js / pnpm 版本核对、`pnpm install` 依赖安装；
- 全程运行验证：`pnpm test`、`pnpm typecheck`、`pnpm coverage`、`pnpm build`、`pnpm preview` 逐项执行并核对输出；
- 截图：在本机 Microsoft Edge 与本机终端中截取，页面图只保留内容、不含桌面与任务栏，共 7 张；
- 测试用例断言核对、类型契约行确认、覆盖率结果判读；
- Git 提交管理与公开仓库推送；
- 本报告的撰写与数据核对（版本号、构建输出、截图引用逐条核对）。

## 四、声明

- TS Lab 1–4、T1/T2/T3 测试、类型检查、覆盖率与生产构建均已在本机真实运行并通过自检，截图均为实际运行结果，无虚构；
- 全程未使用 `any` 压制类型报错；确需绕过类型检查处仅为 `@ts-expect-error` 契约用例；
- 本讲按指导书要求只做 CI、不做 CD（持续部署），未生成线上访问链接；
- 公开仓库已推送：https://github.com/k423yyds/se3306-exp5 （含全部源码、7 张截图与四份文档）；
- 以上内容如有不实，愿按课程规定接受处理。

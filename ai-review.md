# ai-review.md：AI 审码记录

> 本文件是本次实验的代码自查记录。三件套 = 本文件 + `AI使用声明.md` + 运行/截图证据（`实验截图/`）。

## 一、审查范围

审查覆盖实验五全部源码与配置：`src/types.ts`、`src/api/movies.ts`、`src/composables/useMovies.ts`、`src/components/MovieCard.vue`、`src/components/MovieList.vue`、三个 `*.spec.ts`、`src/lab/lab1.ts`、`src/lab/lab2.ts`、`src/test/setup.ts`、`src/App.vue`、`src/main.ts`、`src/assets/main.css`，以及 `package.json`、`vite.config.ts`、`vitest.config.ts`、`tsconfig*.json`、`env.d.ts`、`index.html`、`.gitignore`。

## 二、对照合格线逐条核对

| 合格线 | 核对结果 | 证据 |
|---|---|---|
| 工程能跑起来，页面正常渲染 | ✅ `pnpm dev` / `pnpm preview` 均正常，5 部影片渲染 | 1.1_env、1.1_home、7.4_preview |
| TS 类型标注齐全，不用 any 压报错 | ✅ `vue-tsc` 0 错误，源码无 `any` | 4.3_typecheck |
| T1 组件测试：渲染与事件 | ✅ 3 例通过（标题年份、emit id、props 更新） | 4.1_test |
| T2 组合式函数与类型契约 | ✅ 3 例通过（add 落盘、remove 真假、`@ts-expect-error` 契约） | 4.1_test |
| T3 接口 mock：成功 / 失败两态 | ✅ 2 例通过（mockResolvedValue / mockRejectedValue） | 4.1_test |
| 覆盖率主要组件功能有用例 | ✅ 组件与组合式函数 100%；总语句 87.17%、行 94.11% | 4.2_coverage |
| 生产构建通过、可预览 | ✅ 21 模块，288ms，`dist/` 三件产物 | 7.4_build、7.4_preview |
| CI 四阶段门禁接入 | ✅ install → test → typecheck → build | `.github/workflows/verify.yml` |

## 三、diff 摘要（与指导书基础示例的差异）

1. **模型字段更全**：指导书示例 `Movie` 只有 `id/title/year`；本项目按 Lab 2 要求补了 `rating`、`watched`，`add` 入参把这两项设为可选并在内部补默认值（`rating: 0`、`watched: false`），既保留类型契约又兼容示例调用。
2. **卡片 props 收窄**：`MovieCard` 不持有完整模型，用 `Pick<Movie, 'id' | 'title' | 'year'>` 声明入参，完整模型由列表层持有，职责边界更清楚。
3. **状态三态闭合**：`MovieList` 用 `loading / error / list` 三个 `ref` 组织界面，`try/catch/finally` 保证失败后 loading 一定收口，错误文案固定为「加载失败，请稍后再试」。
4. **测试隔离**：`setup.ts` 每个用例前清 `localStorage`，T3 用例前 `vi.resetAllMocks()`，避免用例间共享状态导致单独跑过、一起跑挂。
5. **选择器约定**：所有测试选择器走 `data-test` 锚点（`title / year / remove / item / loading / error`），不依赖 class 名，样式调整不会让测试失效。

## 四、运行验证记录

| 验证项 | 命令/操作 | 结果 |
|---|---|---|
| 依赖安装 | `pnpm install` | ✅ 155 个包安装成功 |
| 测试 | `pnpm test` | ✅ 3 个文件、8 个用例全部通过 |
| 类型检查 | `pnpm typecheck`（`vue-tsc --noEmit`） | ✅ 无输出，退出码 0 |
| 覆盖率 | `pnpm coverage` | ✅ v8 报告：组件 / 组合式函数 100%，`api/movies.ts` 因被整体 mock 未直接覆盖 |
| 生产构建 | `pnpm build` | ✅ 21 个模块，288ms |
| 生产预览 | `pnpm preview`（4173） | ✅ 列表页正常 |

## 五、审查发现的问题与处理

| 问题 | 处理 |
|---|---|
| 终端里 typeText 输入含反斜杠路径时 `\` 被吞，路径拼成 `C:Userscyj...` | 路径一律改用正斜杠（PowerShell 接受 `/`），`cd` 与 `pnpm` 调用恢复正常 |
| 卡片标题断言 `toBe` 失败：标题与年份在同一个 `h3` 内，`text()` 会拼接两者 | 模板拆成两个 `span`，标题锚点与年份锚点各自独立取值 |
| `@ts-expect-error` 契约行必须被类型检查到才算守得住 | `tsconfig.app.json` 不排除 spec 文件，保证该行纳入 `vue-tsc` 检查；若类型被放宽成 `any`，该行会变成「未使用注释」并使检查变红 |
| 覆盖率中 `api/movies.ts` 语句覆盖偏低 | 属预期：T3 按指导书要求整体 mock 掉请求层，种子数据与延迟不被直接执行；不为凑覆盖率补无意义断言 |
| 本机 PATH 未含全局 npm bin，终端直接 `pnpm` 不可用 | 会话内把 `C:/Users/cyj/AppData/Roaming/npm` 加入 `$env:Path`，功能不受影响 |

## 六、审查结论

代码符合指导书 TS 练习与 Vitest 练习要求：类型标注完整且无 `any`，组件 props/emits 类型化，组合式函数状态单一来源，测试覆盖渲染、交互、关键函数输入输出与接口成功/失败两态，mock 路径与断言时机正确。类型检查、测试、覆盖率、生产构建全部通过，运行验证证据齐全（7 张截图 + 构建日志）。

CI 流水线 `.github/workflows/verify.yml` 按 install → test → typecheck → build 四阶段配置门禁；本讲按要求只做 CI、不做 CD。公开仓库：https://github.com/k423yyds/se3306-exp5 。

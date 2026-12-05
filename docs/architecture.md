# 架构说明

## 目标

- 每个工具一个可独立安装的包，包之间不共享运行时代码
- 算法实现保持零运行时依赖，浏览器和 Node 都能用
- 演示站只负责组合和展示，不承载算法
- 开源边界清晰：只提供基础编码 / 哈希能力

## 仓库结构

```text
base64box/
  packages/<tool>/           # 14 个算法包
    src/index.ts             # 实现与导出
    test/index.test.ts       # node:test 测试
    README.md                # 包级文档
    LICENSE                  # npm tarball 需要
  apps/demo/                 # Vite + React 演示站（FSD）
  docs/                      # 架构与发布文档
  scripts/build-libs.mjs     # 顺序构建全部算法包
  ops/                       # 本地预览脚本
```

## 包的设计约定

1. **一个包只做一件事**。例如编码和解码拆成两个包，避免为了用一个方向而安装另一半。
2. **包之间零依赖**。UTF-8 转换、hex 转换这类小工具在每个包里各留一份，宁可重复也不引入共享包。
3. **核心 API 面向字节**。`Uint8Array` 是算法层的通用输入输出，文本转换放在单独的包里。
4. **选项显式**。URL-safe、补位、严格模式等行为都通过 options 表达，不靠隐式猜测。
5. **错误可预期**。非法输入抛 `TypeError` / `RangeError`，宽松模式在 README 中写清楚。
6. **双格式产物**。每个包用 tsup 输出 ESM + CJS + `.d.ts`，`sideEffects: false` 便于 tree-shaking。
7. **包自包含**。每个包有自己的 `package.json`、README、LICENSE 和测试，可以单独发布。

## 演示站的 FSD 分层

```text
app      入口、路由、全局样式
pages    总览页、工具详情页
widgets  工具卡片、通用工作台
features 一个工具一个 feature（ui + model）
entities 工具元数据与类型
shared   UI 基础件、lib、配置
```

依赖方向只能向下：

```text
app → pages → widgets → features → entities → shared
```

- `features` 调用 `packages/` 里的算法包
- `entities` 只放工具元数据，不引入算法实现
- `shared` 不反向依赖任何上层
- 新增工具时，算法进 `packages/`，展示逻辑进 `features/<tool>/`

## 构建与测试

- `npm run build:libs`：按顺序调用每个包的 tsup 构建
- `npm run build`：先构建算法包，再构建演示站
- `npm test`：逐个包执行 `tsx --test`
- `npm run typecheck`：全工作区 `tsc --noEmit`
- `npm run lint` / `npm run format:check`：代码规范与格式检查

演示站依赖 workspace 中已构建的 `dist`，所以本地开发前要先 `npm run build:libs`。

## 新增一个工具

1. 在 `packages/` 下新建包，补 `src`、`test`、`README`、`LICENSE`、元数据
2. 在根 `package.json` 的 workspace 中确认能被收录（`packages/*` 已覆盖）
3. 在 `entities/tool` 注册元数据
4. 在 `features/<tool>` 实现 `ui` 和 `model`
5. 在工具详情页的注册表中接上组件
6. 补 changeset，跑完整验证

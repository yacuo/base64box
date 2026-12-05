# 参与贡献

感谢你愿意为 Base64Box 出力。这个仓库由 14 个可独立发布的算法包和一个 FSD 演示站组成，改动请尽量保持“一个包只做一件事”。

## 环境要求

- Node.js >= 20.19（Vite 7 的要求）
- npm >= 10

## 本地开发

```bash
npm install
npm run build:libs   # 构建全部算法包
npm test             # 跑全部包的测试
npm run dev          # 构建算法包并启动演示站
npm run build        # 构建全部包 + 演示站
```

后台预览：

```bash
bash ops/restart-preview.sh
bash ops/stop-preview.sh
```

## 目录约定

- `packages/<tool>/src`：算法实现，零运行时依赖
- `packages/<tool>/test`：`node:test` 测试
- `apps/demo/src`：按 FSD 六层组织（app / pages / widgets / features / entities / shared）
- `docs/`：架构与发布说明

## 修改代码时

1. 先开 issue 说明问题和方案，避免大改返工。
2. 行为变更必须补测试，测试放在对应包的 `test/` 下。
3. 提交前本地跑完：

   ```bash
   npm run typecheck
   npm run lint
   npm run format:check
   npm test
   npm run build
   ```

4. 如果修改了会被发布的包，补一个 changeset：

   ```bash
   npx changeset
   ```

   演示站 `@base64box/demo` 不发布，不需要 changeset。

## 提交规范

- 使用 Conventional Commits，例如 `fix(base64-encode): handle empty input`
- 使用 DCO 签署贡献：

  ```bash
  git commit -s
  ```

  这会在提交信息末尾加 `Signed-off-by`，表示你有权按 MIT 协议贡献该代码。

## Pull Request

- 一个 PR 只做一件事，附带测试和 changeset
- 描述里写清楚动机、行为和验证方式
- 确保 CI 的 build / typecheck / lint / format / test 全部通过

## 发布

发布由维护者通过 Changesets 完成，流程见 [docs/publishing.md](docs/publishing.md)。普通贡献者不需要接触 npm token。

## 行为准则

参与本项目即表示同意遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

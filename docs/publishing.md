# 发布说明

项目使用 [Changesets](https://github.com/changesets/changesets) 管理 14 个独立包的版本与发布。

## 一次性准备

1. 在 npm 创建 `@base64box` scope，并确认 14 个包名可用：

   ```bash
   npm view @base64box/base64-encode version
   ```

   返回 404 表示名字可用。

2. 在 GitHub 仓库添加 secret `NPM_TOKEN`，使用 npm 的 Automation token。
3. 仓库默认分支保持为 `main`，发布工作流监听该分支。

## 日常发布流程

1. 修改代码并补测试。
2. 为受影响的可发布包创建 changeset：

   ```bash
   npx changeset
   ```

   选择包、选择版本级别（patch / minor / major），写一句变更说明。

3. 提交 changeset 文件并合并 PR。
4. `Release` 工作流会在 `main` 上创建或更新一个版本 PR：
   - 更新各包 `package.json` 版本
   - 生成各包的 `CHANGELOG.md`
   - 更新内部依赖范围
5. 合并版本 PR 后，工作流会执行 `changeset publish`，把新版本发布到 npm，并创建 git tag。

演示站 `@base64box/demo` 在 `.changeset/config.json` 中被标记为忽略，不会发布。

## 本地检查

发布前可以本地 dry-run：

```bash
npm run build
npm pack --dry-run -w @base64box/base64-encode
npm publish --dry-run -w @base64box/base64-encode
```

`npm pack --dry-run` 应该能看到 `dist/`、`README.md`、`LICENSE`、`package.json`。

## 发布完整性

Release 工作流设置了 `NPM_CONFIG_PROVENANCE=true`，npm 会生成 provenance 证明，把包和这次 GitHub Actions 构建关联起来。要启用它，npm token 需要有发布权限，工作流需要 `id-token: write`（已在 workflow 中配置）。

## 版本策略

- 包之间保持独立版本，不强制统一
- 包内修复发 patch，新增选项 / 导出发 minor，破坏性变更发 major
- 内部依赖通过 `updateInternalDependencies: patch` 自动升级
- 0.x 阶段也要遵守语义化版本，避免用户升级时出现意外

## 注意

- 不要把 npm token 写进仓库或本地文件
- 首次发布前先确认 `@base64box` scope 已创建
- 发布后在 npm 页面确认 README、LICENSE、源码仓库链接都正确

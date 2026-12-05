# Base64Box Core

[![CI](https://github.com/yacuo/base64box/actions/workflows/ci.yml/badge.svg)](https://github.com/yacuo/base64box/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-ff5a2b.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D20.19-3c873a.svg)](package.json)

[English](README.en.md) | 中文

一组**零依赖、可单独安装**的 Base64 / Base32 / 哈希算法包，外加一个按 **Feature-Sliced Design（FSD）** 六层组织的聚合演示站。

- **一个工具一个包**：独立 `package.json`、独立版本号，按需安装
- **零运行时依赖**：纯 TypeScript，ESM + CJS + `.d.ts`
- **算法与站点分离**：`packages/` 只放算法，`apps/demo/` 只放演示

## 包一览

| 分类          | 包                                                         |
| ------------- | ---------------------------------------------------------- |
| Base64 编码   | [`@base64box/base64-encode`](packages/base64-encode)       |
| Base64 解码   | [`@base64box/base64-decode`](packages/base64-decode)       |
| 文本 → Base64 | [`@base64box/text-to-base64`](packages/text-to-base64)     |
| Base64 → 文本 | [`@base64box/base64-to-text`](packages/base64-to-text)     |
| Base64 互转   | [`@base64box/base64-converter`](packages/base64-converter) |
| Base32 编码   | [`@base64box/base32-encode`](packages/base32-encode)       |
| Base32 解码   | [`@base64box/base32-decode`](packages/base32-decode)       |
| MD5           | [`@base64box/md5`](packages/md5)                           |
| SHA-256       | [`@base64box/sha256`](packages/sha256)                     |
| 文件 → Base64 | [`@base64box/file-to-base64`](packages/file-to-base64)     |
| 图片 → Base64 | [`@base64box/image-to-base64`](packages/image-to-base64)   |
| Base64 → 图片 | [`@base64box/base64-to-image`](packages/base64-to-image)   |
| PDF → Base64  | [`@base64box/pdf-to-base64`](packages/pdf-to-base64)       |
| Base64 → PDF  | [`@base64box/base64-to-pdf`](packages/base64-to-pdf)       |

## 快速开始

需要 Node.js >= 20.19。

```bash
npm install
npm run dev      # 先构建全部包，再启动演示站
npm test         # 跑所有包的测试
npm run build    # 构建全部包 + 演示站
```

后台预览（PID 与日志在 `.run/`，启动只输出一行）：

```bash
bash ops/restart-preview.sh   # 停止旧进程、重新编译并启动
bash ops/stop-preview.sh      # 停止当前预览
```

## 目录

```text
base64box/
  packages/        # 14 个可独立发布的算法包
  apps/demo/       # Vite + React + FSD 演示站
    src/
      app/         # 入口、路由、全局样式
      pages/       # 总览页、工具详情页
      widgets/     # 工具卡片、通用工作台
      features/    # 一个工具一个 feature
      entities/    # 工具元数据
      shared/      # UI 基础件、lib、配置
  scripts/         # 构建脚本
```

## 演示站

首页聚合展示 14 个工具，点击任意工具进入独立测试页：输入、选项、实时输出、复制、错误提示都在同一个工作台里完成。

## 开源边界

这里只提供**基础算法**。以下能力不包含在本仓库：

- 字符集编码表与自动编码识别
- HEIC / AVIF / ICO / TIFF 等图片转码
- ZIP 打包、分片流式处理
- 针对脏数据的激进清洗启发式

## 文档

- [架构说明](docs/architecture.md)
- [发布说明](docs/publishing.md)
- [参与贡献](CONTRIBUTING.md)
- [安全策略](SECURITY.md)
- [行为准则](CODE_OF_CONDUCT.md)

## 安全提示

- MD5 已被密码学攻破，只适合校验和、缓存键等兼容用途
- 纯 JS SHA-256 不是恒定时间，安全场景请使用 Web Crypto
- Base64 / Base32 是编码，不是加密

## License

[MIT](LICENSE)

# Base64Box

[![Website](https://img.shields.io/badge/website-base64box.com-ff5a2b.svg)](https://base64box.com/)
[![CI](https://github.com/yacuo/base64box/actions/workflows/ci.yml/badge.svg)](https://github.com/yacuo/base64box/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-ff5a2b.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D18-3c873a.svg)](packages/base64-encode/package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6.svg)](tsconfig.base.json)

[English](README.en.md) | 中文

**面向生产环境的零依赖 Base64 / Base32 / 哈希工具链。**

Base64Box 是一套可以直接嵌入生产系统的编码基础设施：14 个独立发布、按需安装的 TypeScript 包，覆盖 Base64、Base32、MD5、SHA-256，以及文本、文件、图片、PDF 的互转。同一套算法同时驱动在线工具站 **[base64box.com](https://base64box.com/)**。

- **生产可用**：严格 TypeScript、零运行时依赖、14 个包各自带测试、统一错误码。
- **按需安装**：一个工具一个包，独立版本号，tree-shakable，不把无关代码带进构建。
- **双格式交付**：ESM + CJS + `.d.ts`，核心算法可在浏览器、Node.js 与边缘运行时使用。
- **长期可维护**：算法与站点严格分离，`packages/` 不依赖任何框架，升级路径清晰。
- **与线上工具同源**：`https://base64box.com/` 的每个工具都由这些包直接驱动，真实使用持续验证行为一致性。

## 在线体验

打开 **[https://base64box.com/](https://base64box.com/)** 即可使用全部 14 个工具，无需安装，文件只在浏览器本地处理。

常用入口：

- [Base64 Encode](https://base64box.com/base64-encode/)
- [Base64 Decode](https://base64box.com/base64-decode/)
- [Base32 Encode](https://base64box.com/base32-encode/)
- [MD5 Generator](https://base64box.com/md5-hash-generator/)
- [SHA-256 Generator](https://base64box.com/sha256-generator/)

## 为什么选择 Base64Box

很多编码工具只解决“能跑”。Base64Box 的目标是让编码能力可以像基础设施一样被依赖：

- **行为可预测**：不静默清洗、不猜测编码，非法输入抛出带错误码的 `Base64BoxError`。
- **依赖面为零**：所有包没有运行时依赖，不引入额外的供应链和安装体积。
- **边界清晰**：算法包只做算法，不绑定 React、Vite 或任何站点框架。
- **发布独立**：一个工具一个包、一个版本号，升级某个工具不会牵动整条链路。
- **类型即文档**：完整的 `.d.ts`，在编辑器和 CI 里都能直接获得类型约束。
- **持续验证**：每个包都有独立测试，线上站点 `https://base64box.com/` 也在持续使用同一套实现。

## 包一览

| 分类          | 包                                                         | 在线工具                                                                      |
| ------------- | ---------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Base64 编码   | [`@base64box/base64-encode`](packages/base64-encode)       | [base64box.com/base64-encode](https://base64box.com/base64-encode/)           |
| Base64 解码   | [`@base64box/base64-decode`](packages/base64-decode)       | [base64box.com/base64-decode](https://base64box.com/base64-decode/)           |
| 文本 → Base64 | [`@base64box/text-to-base64`](packages/text-to-base64)     | [base64box.com/text-to-base64](https://base64box.com/text-to-base64/)         |
| Base64 → 文本 | [`@base64box/base64-to-text`](packages/base64-to-text)     | [base64box.com/base64-to-text](https://base64box.com/base64-to-text/)         |
| Base64 互转   | [`@base64box/base64-converter`](packages/base64-converter) | [base64box.com/base64-converter](https://base64box.com/base64-converter/)     |
| Base32 编码   | [`@base64box/base32-encode`](packages/base32-encode)       | [base64box.com/base32-encode](https://base64box.com/base32-encode/)           |
| Base32 解码   | [`@base64box/base32-decode`](packages/base32-decode)       | [base64box.com/base32-decode](https://base64box.com/base32-decode/)           |
| MD5           | [`@base64box/md5`](packages/md5)                           | [base64box.com/md5-hash-generator](https://base64box.com/md5-hash-generator/) |
| SHA-256       | [`@base64box/sha256`](packages/sha256)                     | [base64box.com/sha256-generator](https://base64box.com/sha256-generator/)     |
| 文件 → Base64 | [`@base64box/file-to-base64`](packages/file-to-base64)     | [base64box.com/file-to-base64](https://base64box.com/file-to-base64/)         |
| 图片 → Base64 | [`@base64box/image-to-base64`](packages/image-to-base64)   | [base64box.com/image-to-base64](https://base64box.com/image-to-base64/)       |
| Base64 → 图片 | [`@base64box/base64-to-image`](packages/base64-to-image)   | [base64box.com/base64-to-image](https://base64box.com/base64-to-image/)       |
| PDF → Base64  | [`@base64box/pdf-to-base64`](packages/pdf-to-base64)       | [base64box.com/pdf-to-base64](https://base64box.com/pdf-to-base64/)           |
| Base64 → PDF  | [`@base64box/base64-to-pdf`](packages/base64-to-pdf)       | [base64box.com/base64-to-pdf](https://base64box.com/base64-to-pdf/)           |

## 快速开始

安装单个包：

```bash
npm i @base64box/base64-encode
```

```ts
import { encodeBase64 } from "@base64box/base64-encode";

encodeBase64(new TextEncoder().encode("hello")); // "aGVsbG8="
encodeBase64(bytes, { urlSafe: true, padding: false });
```

在仓库内开发（需要 Node.js >= 20.19）：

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
  packages/        # 14 个可独立发布的零依赖算法包
  apps/demo/       # Vite + React + FSD 演示站
    src/
      app/         # 入口、路由、全局样式
      pages/       # 总览页、工具详情页
      widgets/     # 工具卡片、通用工作台
      features/    # 一个工具一个 feature
      entities/    # 工具元数据
      shared/      # UI 基础件、lib、配置
  docs/            # 架构与发布说明
  scripts/         # 构建脚本
```

## 在线站点

**[base64box.com](https://base64box.com/)** 是这套包的官方在线实现：首页聚合展示 14 个工具，点击任意工具进入独立页面，输入、选项、实时输出、复制和错误提示都在同一个工作台里完成。

站点负责交互与展示，算法仍然来自 `packages/`；两者的边界在 [架构说明](docs/architecture.md) 里有详细说明。

## 开源边界

这里只提供可复用的基础算法。以下能力属于站点层，不包含在本仓库：

- 字符集编码表与自动编码识别
- HEIC / AVIF / ICO / TIFF 等图片转码
- ZIP 打包、分片流式处理
- 针对脏数据的激进清洗启发式

## 文档

- [在线工具站](https://base64box.com/)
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

---

Website: [https://base64box.com/](https://base64box.com/) · GitHub: [yacuo/base64box](https://github.com/yacuo/base64box) · npm: [@base64box](https://www.npmjs.com/org/base64box)

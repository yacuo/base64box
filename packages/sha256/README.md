# @base64box/sha256

在线体验：[base64box.com/sha256-generator](https://base64box.com/sha256-generator/)

零依赖、同步的纯 TypeScript SHA-256 实现。

## 安装

```bash
npm i @base64box/sha256
```

## 使用

```ts
import { sha256, sha256Hex } from "@base64box/sha256";

sha256Hex("hello"); // "2cf24dba5fb0a30e..."
sha256("hello"); // Uint8Array(32)
```

## API

| 函数               | 返回         | 说明         |
| ------------------ | ------------ | ------------ |
| `sha256(input)`    | `Uint8Array` | 32 字节摘要  |
| `sha256Hex(input)` | `string`     | 小写十六进制 |

`input` 支持 `string`（按 UTF-8）或 `Uint8Array`。

> 纯 JS 实现不是恒定时间，安全场景请使用 Web Crypto（`crypto.subtle.digest`）。

## License

MIT

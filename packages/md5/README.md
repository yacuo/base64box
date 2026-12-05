# @base64box/md5

在线体验：[base64box.com/md5-hash-generator](https://base64box.com/md5-hash-generator/)

零依赖、同步的纯 TypeScript MD5 实现。

## 安装

```bash
npm i @base64box/md5
```

## 使用

```ts
import { md5, md5Hex } from "@base64box/md5";

md5Hex("hello"); // "5d41402abc4b2a76b9719d911017c592"
md5("hello"); // Uint8Array(16)
```

## API

| 函数            | 返回         | 说明         |
| --------------- | ------------ | ------------ |
| `md5(input)`    | `Uint8Array` | 16 字节摘要  |
| `md5Hex(input)` | `string`     | 小写十六进制 |

`input` 支持 `string`（按 UTF-8）或 `Uint8Array`。

> MD5 已不安全，仅适用于校验、缓存键等非安全场景。

## License

MIT

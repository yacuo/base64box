# @base64box/base64-decode

在线体验：[base64box.com/base64-decode](https://base64box.com/base64-decode/)

零依赖 Base64 解码器，返回原始字节。

## 安装

```bash
npm i @base64box/base64-decode
```

## 使用

```ts
import { decodeBase64 } from "@base64box/base64-decode";

decodeBase64("aGVsbG8="); // Uint8Array
decodeBase64("-_-_", { urlSafe: true });
```

## 选项

| 选项                  | 类型      | 默认    | 说明                  |
| --------------------- | --------- | ------- | --------------------- |
| `urlSafe`             | `boolean` | `false` | 接受 `-` / `_` 字母表 |
| `allowMissingPadding` | `boolean` | `true`  | 允许省略末尾 `=`      |

非法输入会抛出 `Base64BoxError`，`code` 为 `INVALID_BASE64` 或 `INVALID_PADDING`。

## License

MIT

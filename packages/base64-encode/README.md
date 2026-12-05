# @base64box/base64-encode

在线体验：[base64box.com/base64-encode](https://base64box.com/base64-encode/)

零依赖 Base64 编码器，支持 URL-safe 字母表与去掉补位。

## 安装

```bash
npm i @base64box/base64-encode
```

## 使用

```ts
import { encodeBase64 } from "@base64box/base64-encode";

encodeBase64(new TextEncoder().encode("hello")); // "aGVsbG8="
encodeBase64(bytes, { urlSafe: true, padding: false });
```

## 选项

| 选项      | 类型      | 默认    | 说明                        |
| --------- | --------- | ------- | --------------------------- |
| `urlSafe` | `boolean` | `false` | 用 `-` / `_` 替换 `+` / `/` |
| `padding` | `boolean` | `true`  | 是否保留末尾 `=`            |

## License

MIT

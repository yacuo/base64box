# @base64box/base32-encode

在线体验：[base64box.com/base32-encode](https://base64box.com/base32-encode/)

零依赖 Base32（RFC 4648）编码器。

## 安装

```bash
npm i @base64box/base32-encode
```

## 使用

```ts
import { encodeBase32 } from "@base64box/base32-encode";

encodeBase32(new TextEncoder().encode("hello")); // "NBSWY3DP"
encodeBase32(bytes, { padding: false });
```

## 选项

| 选项      | 类型      | 默认   | 说明             |
| --------- | --------- | ------ | ---------------- |
| `padding` | `boolean` | `true` | 是否保留末尾 `=` |

## License

MIT

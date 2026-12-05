# @base64box/base32-decode

在线体验：[base64box.com/base32-decode](https://base64box.com/base32-decode/)

零依赖 Base32（RFC 4648）解码器，返回原始字节。

## 安装

```bash
npm i @base64box/base32-decode
```

## 使用

```ts
import { decodeBase32 } from "@base64box/base32-decode";

new TextDecoder().decode(decodeBase32("NBSWY3DP")); // "hello"
decodeBase32("MFRGG===", { padding: true });
```

## 选项

| 选项      | 类型      | 默认   | 说明              |
| --------- | --------- | ------ | ----------------- |
| `padding` | `boolean` | `true` | 是否接受 `=` 补位 |

非法输入会抛出 `Base64BoxError`（`code: "INVALID_BASE32"`）。

## License

MIT

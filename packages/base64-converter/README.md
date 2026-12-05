# @base64box/base64-converter

在线体验：[base64box.com/base64-converter](https://base64box.com/base64-converter/)

在标准 Base64 与 URL-safe Base64 之间转换，并可增删补位。

## 安装

```bash
npm i @base64box/base64-converter
```

## 使用

```ts
import { convertBase64, detectBase64Variant } from "@base64box/base64-converter";

convertBase64("+/+/", { target: "url-safe" }); // "-_-_"
convertBase64("aGVsbG8", { target: "standard" }); // "aGVsbG8="
detectBase64Variant("-_-_"); // { variant: "url-safe", padding: false }
```

## API

| 函数                                         | 说明                       |
| -------------------------------------------- | -------------------------- |
| `convertBase64(input, { target, padding? })` | 转换字母表与补位，不做解码 |
| `detectBase64Variant(input)`                 | 识别标准 / URL-safe / 混合 |

## License

MIT

# @base64box/text-to-base64

在线体验：[base64box.com/text-to-base64](https://base64box.com/text-to-base64/)

把 UTF-8 文本编码为 Base64。

## 安装

```bash
npm i @base64box/text-to-base64
```

## 使用

```ts
import { textToBase64 } from "@base64box/text-to-base64";

textToBase64("hello"); // "aGVsbG8="
textToBase64("hello", { urlSafe: true, padding: false });
```

## 选项

| 选项      | 类型      | 默认    | 说明                        |
| --------- | --------- | ------- | --------------------------- |
| `urlSafe` | `boolean` | `false` | 用 `-` / `_` 替换 `+` / `/` |
| `padding` | `boolean` | `true`  | 是否保留末尾 `=`            |

## License

MIT

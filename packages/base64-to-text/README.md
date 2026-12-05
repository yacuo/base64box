# @base64box/base64-to-text

在线体验：[base64box.com/base64-to-text](https://base64box.com/base64-to-text/)

把 Base64 解码为 UTF-8 文本。

## 安装

```bash
npm i @base64box/base64-to-text
```

## 使用

```ts
import { base64ToText } from "@base64box/base64-to-text";

base64ToText("aGVsbG8="); // "hello"
base64ToText("/w=="); // "\uFFFD"（宽松模式）
base64ToText("/w==", { strict: true }); // 抛 Base64BoxError
```

## 选项

| 选项                  | 类型      | 默认    | 说明                  |
| --------------------- | --------- | ------- | --------------------- |
| `urlSafe`             | `boolean` | `false` | 接受 `-` / `_` 字母表 |
| `allowMissingPadding` | `boolean` | `true`  | 允许省略末尾 `=`      |
| `strict`              | `boolean` | `false` | 非 UTF-8 字节时抛错   |

> 需要原始字节时请使用 `@base64box/base64-decode`。

## License

MIT

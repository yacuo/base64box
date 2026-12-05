# @base64box/base64-to-pdf

在线体验：[base64box.com/base64-to-pdf](https://base64box.com/base64-to-pdf/)

把 Base64 或 PDF data URI 还原成可下载的 Blob。

## 安装

```bash
npm i @base64box/base64-to-pdf
```

## 使用

```ts
import { base64ToPdf, revokeObjectUrl } from "@base64box/base64-to-pdf";

const pdf = await base64ToPdf(base64);
location.href = pdf.url;

// 用完释放
revokeObjectUrl(pdf.url);
```

## 返回

| 字段     | 类型     | 说明              |
| -------- | -------- | ----------------- |
| `blob`   | `Blob`   | `application/pdf` |
| `url`    | `string` | object URL        |
| `size`   | `number` | 字节数            |
| `base64` | `string` | 规范化后的 Base64 |

解码后没有 `%PDF-` 文件头会抛出 `Base64BoxError`。

## License

MIT

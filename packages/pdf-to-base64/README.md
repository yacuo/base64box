# @base64box/pdf-to-base64

在线体验：[base64box.com/pdf-to-base64](https://base64box.com/pdf-to-base64/)

把 PDF 文件转成 Base64 / data URI，并校验 PDF 文件头。

## 安装

```bash
npm i @base64box/pdf-to-base64
```

## 使用

```ts
import { pdfToBase64 } from "@base64box/pdf-to-base64";

const { base64, dataUri, size } = await pdfToBase64(file);
```

## 说明

- 只接受包含 `%PDF-` 文件头的文件（在前 1024 字节内查找）
- 不做 PDF 解析、压缩或加密处理

## License

MIT

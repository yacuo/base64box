# @base64box/file-to-base64

在线体验：[base64box.com/file-to-base64](https://base64box.com/file-to-base64/)

把浏览器里的 `File` / `Blob` 转成 Base64 或 data URI。

## 安装

```bash
npm i @base64box/file-to-base64
```

## 使用

```ts
import { fileToBase64 } from "@base64box/file-to-base64";

const base64 = await fileToBase64(fileInput.files[0]);
const dataUri = await fileToBase64(file, { dataUri: true });
```

## 选项

| 选项      | 类型      | 默认          | 说明                  |
| --------- | --------- | ------------- | --------------------- |
| `dataUri` | `boolean` | `false`       | 返回完整 data URI     |
| `mime`    | `string`  | 文件自身 type | 覆盖 data URI 的 MIME |

## License

MIT

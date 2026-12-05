# @base64box/base64-to-image

在线体验：[base64box.com/base64-to-image](https://base64box.com/base64-to-image/)

把 Base64 或图片 data URI 还原成 Blob 和 object URL。

## 安装

```bash
npm i @base64box/base64-to-image
```

## 使用

```ts
import { base64ToImage, revokeObjectUrl } from "@base64box/base64-to-image";

const image = await base64ToImage(dataUri);
img.src = image.url;

// 用完释放
revokeObjectUrl(image.url);
```

## 返回

| 字段               | 类型     | 说明                   |
| ------------------ | -------- | ---------------------- |
| `blob`             | `Blob`   | 图片二进制             |
| `url`              | `string` | object URL             |
| `mime`             | `string` | 图片 MIME              |
| `width` / `height` | `number` | 尺寸，无法读取时为 `0` |
| `size`             | `number` | 字节数                 |

## License

MIT

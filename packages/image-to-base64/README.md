# @base64box/image-to-base64

在线体验：[base64box.com/image-to-base64](https://base64box.com/image-to-base64/)

把浏览器里的图片转成 Base64 / data URI，并返回宽高。

## 安装

```bash
npm i @base64box/image-to-base64
```

## 使用

```ts
import { imageToBase64 } from "@base64box/image-to-base64";

const result = await imageToBase64(file);
// { base64, dataUri, mime, width, height, size }
```

## 说明

- 优先使用文件自身的 MIME，缺失时按 PNG / JPEG / GIF / WebP / BMP 魔数识别
- 只在浏览器环境读取尺寸（`createImageBitmap` 不可用时返回 `0`）
- 不支持 HEIC / AVIF 等格式转码

## License

MIT

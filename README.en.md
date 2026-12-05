# Base64Box

[![Website](https://img.shields.io/badge/website-base64box.com-ff5a2b.svg)](https://base64box.com/)
[![CI](https://github.com/yacuo/base64box/actions/workflows/ci.yml/badge.svg)](https://github.com/yacuo/base64box/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-ff5a2b.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D18-3c873a.svg)](packages/base64-encode/package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6.svg)](tsconfig.base.json)

[中文](README.md) | English

**A zero-dependency Base64 / Base32 / hashing toolkit built for production.**

Base64Box is encoding infrastructure you can embed directly into production systems: 14 independently published, individually installable TypeScript packages covering Base64, Base32, MD5, SHA-256, and text / file / image / PDF conversion. The same implementations power the live tool site **[base64box.com](https://base64box.com/)**.

- **Production-ready**: strict TypeScript, zero runtime dependencies, per-package tests, typed error codes.
- **Install only what you need**: one package per tool, independent versions, tree-shakable.
- **Dual-format delivery**: ESM + CJS + `.d.ts`; core algorithms run in browsers, Node.js, and edge runtimes.
- **Built to last**: algorithms and site are strictly separated; `packages/` depends on no framework.
- **Validated in production**: every tool on `https://base64box.com/` is driven by these packages.

## Try it online

Open **[https://base64box.com/](https://base64box.com/)** to use all 14 tools with no installation. Files are processed locally in your browser.

Popular entry points:

- [Base64 Encode](https://base64box.com/base64-encode/)
- [Base64 Decode](https://base64box.com/base64-decode/)
- [Base32 Encode](https://base64box.com/base32-encode/)
- [MD5 Generator](https://base64box.com/md5-hash-generator/)
- [SHA-256 Generator](https://base64box.com/sha256-generator/)

## Why Base64Box

Most encoding utilities stop at "it works". Base64Box is designed to be depended on like infrastructure:

- **Predictable behavior**: no silent cleanup, no guessing; invalid input throws `Base64BoxError` with a stable error code.
- **Zero dependency surface**: no runtime dependencies, no extra supply-chain or install weight.
- **Clear boundaries**: algorithm packages stay framework-agnostic — no React, no Vite, no site code.
- **Independent releases**: one tool, one package, one version; upgrading one tool never drags the rest along.
- **Types as documentation**: complete `.d.ts` files that work in your editor and CI.
- **Continuously exercised**: every package has its own tests, and `https://base64box.com/` runs the same code in production.

## Packages

| Category         | Package                                                    | Live tool                                                                     |
| ---------------- | ---------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Base64 encode    | [`@base64box/base64-encode`](packages/base64-encode)       | [base64box.com/base64-encode](https://base64box.com/base64-encode/)           |
| Base64 decode    | [`@base64box/base64-decode`](packages/base64-decode)       | [base64box.com/base64-decode](https://base64box.com/base64-decode/)           |
| Text → Base64    | [`@base64box/text-to-base64`](packages/text-to-base64)     | [base64box.com/text-to-base64](https://base64box.com/text-to-base64/)         |
| Base64 → text    | [`@base64box/base64-to-text`](packages/base64-to-text)     | [base64box.com/base64-to-text](https://base64box.com/base64-to-text/)         |
| Base64 converter | [`@base64box/base64-converter`](packages/base64-converter) | [base64box.com/base64-converter](https://base64box.com/base64-converter/)     |
| Base32 encode    | [`@base64box/base32-encode`](packages/base32-encode)       | [base64box.com/base32-encode](https://base64box.com/base32-encode/)           |
| Base32 decode    | [`@base64box/base32-decode`](packages/base32-decode)       | [base64box.com/base32-decode](https://base64box.com/base32-decode/)           |
| MD5              | [`@base64box/md5`](packages/md5)                           | [base64box.com/md5-hash-generator](https://base64box.com/md5-hash-generator/) |
| SHA-256          | [`@base64box/sha256`](packages/sha256)                     | [base64box.com/sha256-generator](https://base64box.com/sha256-generator/)     |
| File → Base64    | [`@base64box/file-to-base64`](packages/file-to-base64)     | [base64box.com/file-to-base64](https://base64box.com/file-to-base64/)         |
| Image → Base64   | [`@base64box/image-to-base64`](packages/image-to-base64)   | [base64box.com/image-to-base64](https://base64box.com/image-to-base64/)       |
| Base64 → image   | [`@base64box/base64-to-image`](packages/base64-to-image)   | [base64box.com/base64-to-image](https://base64box.com/base64-to-image/)       |
| PDF → Base64     | [`@base64box/pdf-to-base64`](packages/pdf-to-base64)       | [base64box.com/pdf-to-base64](https://base64box.com/pdf-to-base64/)           |
| Base64 → PDF     | [`@base64box/base64-to-pdf`](packages/base64-to-pdf)       | [base64box.com/base64-to-pdf](https://base64box.com/base64-to-pdf/)           |

## Quick start

Install a single package:

```bash
npm i @base64box/base64-encode
```

```ts
import { encodeBase64 } from "@base64box/base64-encode";

encodeBase64(new TextEncoder().encode("hello")); // "aGVsbG8="
encodeBase64(bytes, { urlSafe: true, padding: false });
```

Work on the repository (requires Node.js >= 20.19):

```bash
npm install
npm run dev      # build packages, then start the demo
npm test         # run all package tests
npm run build    # build packages + demo
```

Background preview (PID and logs live in `.run/`):

```bash
bash ops/restart-preview.sh
bash ops/stop-preview.sh
```

## Structure

```text
base64box/
  packages/        # 14 independently publishable, zero-dependency packages
  apps/demo/       # Vite + React + FSD demo
    src/
      app/         # entry, routing, global styles
      pages/       # overview, tool detail
      widgets/     # tool card, shared workbench
      features/    # one feature per tool
      entities/    # tool metadata
      shared/      # UI primitives, lib, config
  docs/            # architecture and publishing
  scripts/         # build scripts
```

## The live site

**[base64box.com](https://base64box.com/)** is the official implementation of these packages: the home page lists all 14 tools, and each tool has its own page with input, options, live output, copy, and error feedback in one workbench.

The site handles interaction and presentation; the algorithms still come from `packages/`. See [Architecture](docs/architecture.md) for the boundary.

## Open-source scope

Only reusable core algorithms are included. The following belongs to the site layer and is intentionally not part of this repository:

- Charset tables or automatic encoding detection
- HEIC / AVIF / ICO / TIFF transcoding
- ZIP packaging or chunked streaming
- Aggressive heuristics for dirty input

## Documentation

- [Live tools](https://base64box.com/)
- [Architecture](docs/architecture.md)
- [Publishing](docs/publishing.md)
- [Contributing](CONTRIBUTING.md)
- [Security](SECURITY.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)

## Security notes

- MD5 is cryptographically broken; use it only for compatibility or checksums.
- The pure-JS SHA-256 implementation is not constant-time. Use Web Crypto for security-critical work.
- Base64 / Base32 are encodings, not encryption.

## License

[MIT](LICENSE)

---

Website: [https://base64box.com/](https://base64box.com/) · GitHub: [yacuo/base64box](https://github.com/yacuo/base64box) · npm: [@base64box](https://www.npmjs.com/org/base64box)

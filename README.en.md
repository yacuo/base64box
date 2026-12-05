# Base64Box Core

Zero-dependency, individually installable Base64 / Base32 / hash packages, plus a demo site organized with **Feature-Sliced Design (FSD)**.

[中文](README.md) | English

- **One package per tool**: independent `package.json` and version
- **Zero runtime dependencies**: pure TypeScript, ESM + CJS + `.d.ts`
- **Algorithms separated from the site**: `packages/` contains algorithms only

## Packages

| Category         | Package                                                    |
| ---------------- | ---------------------------------------------------------- |
| Base64 encode    | [`@base64box/base64-encode`](packages/base64-encode)       |
| Base64 decode    | [`@base64box/base64-decode`](packages/base64-decode)       |
| Text → Base64    | [`@base64box/text-to-base64`](packages/text-to-base64)     |
| Base64 → text    | [`@base64box/base64-to-text`](packages/base64-to-text)     |
| Base64 converter | [`@base64box/base64-converter`](packages/base64-converter) |
| Base32 encode    | [`@base64box/base32-encode`](packages/base32-encode)       |
| Base32 decode    | [`@base64box/base32-decode`](packages/base32-decode)       |
| MD5              | [`@base64box/md5`](packages/md5)                           |
| SHA-256          | [`@base64box/sha256`](packages/sha256)                     |
| File → Base64    | [`@base64box/file-to-base64`](packages/file-to-base64)     |
| Image → Base64   | [`@base64box/image-to-base64`](packages/image-to-base64)   |
| Base64 → image   | [`@base64box/base64-to-image`](packages/base64-to-image)   |
| PDF → Base64     | [`@base64box/pdf-to-base64`](packages/pdf-to-base64)       |
| Base64 → PDF     | [`@base64box/base64-to-pdf`](packages/base64-to-pdf)       |

## Quick start

Requires Node.js >= 20.19.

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
  packages/        # 14 independently publishable packages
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

## Open-source scope

Only the basic algorithms are included. The repository intentionally does not provide:

- Charset tables or automatic encoding detection
- HEIC / AVIF / ICO / TIFF transcoding
- ZIP packaging or streaming
- Aggressive heuristics for dirty input

## Documentation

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

#!/usr/bin/env bash
#
# 重启预览：停止旧进程 → 重新编译全部算法包和演示站 → 启动预览。
#
#   bash ops/restart-preview.sh
#   PORT=5000 bash ops/restart-preview.sh
#
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
RUN="$ROOT/.run"
PID_FILE="$RUN/preview.pid"
LOG="$RUN/preview.log"
HOST="${HOST:-127.0.0.1}"
PORT="${PORT:-4173}"
URL="http://${HOST}:${PORT}"

mkdir -p "$RUN"

stop_preview() {
  local pid=""
  if [ -f "$PID_FILE" ]; then
    pid="$(cat "$PID_FILE" 2>/dev/null || true)"
  fi
  if [ -n "$pid" ] && kill -0 "$pid" 2>/dev/null; then
    kill "$pid" 2>/dev/null || true
    for _ in $(seq 1 25); do
      kill -0 "$pid" 2>/dev/null || break
      sleep 0.2
    done
    kill -9 "$pid" 2>/dev/null || true
  fi
  rm -f "$PID_FILE"

  local lp=""
  for lp in $(lsof -nP -ti "TCP:${PORT}" -sTCP:LISTEN 2>/dev/null || true); do
    local cwd=""
    cwd="$(lsof -a -p "$lp" -d cwd -Fn 2>/dev/null | sed -n 's/^n//p' | head -n 1)"
    case "$cwd" in
      "$ROOT"/*) kill "$lp" 2>/dev/null || true ;;
    esac
  done

  for _ in $(seq 1 25); do
    [ -z "$(lsof -nP -ti "TCP:${PORT}" -sTCP:LISTEN 2>/dev/null || true)" ] && return 0
    sleep 0.2
  done
}

stop_preview

cd "$ROOT"

if [ ! -d node_modules ]; then
  npm install --no-fund --no-audit
fi

if ! npm run build >"$RUN/build.log" 2>&1; then
  echo "构建失败，日志: $RUN/build.log" >&2
  tail -n 30 "$RUN/build.log" >&2
  exit 1
fi

VITE_BIN="$ROOT/node_modules/.bin/vite"
if [ ! -x "$VITE_BIN" ]; then
  echo "找不到 vite，请先执行 npm install" >&2
  exit 1
fi

rm -f "$LOG"

# 独立 session 启动，终端关闭后预览仍在后台运行。
node -e '
const { spawn } = require("node:child_process");
const { openSync } = require("node:fs");
const [bin, cwd, log, host, port] = process.argv.slice(1);
const out = openSync(log, "a");
const child = spawn(
  process.execPath,
  [bin, "preview", "--host", host, "--port", port, "--strictPort"],
  { cwd, detached: true, stdio: ["ignore", out, out] },
);
child.unref();
process.stdout.write(String(child.pid));
' "$VITE_BIN" "$ROOT/apps/demo" "$LOG" "$HOST" "$PORT" >"$PID_FILE"

PID="$(cat "$PID_FILE" 2>/dev/null || true)"
READY=""
for _ in $(seq 1 60); do
  if curl -fsS "$URL/" >/dev/null 2>&1; then
    READY=1
    break
  fi
  if [ -z "$PID" ] || ! kill -0 "$PID" 2>/dev/null; then
    echo "启动失败，日志末尾：" >&2
    tail -n 30 "$LOG" >&2 || true
    exit 1
  fi
  sleep 1
done

if [ -z "$READY" ]; then
  echo "启动超时，日志末尾：" >&2
  tail -n 30 "$LOG" >&2 || true
  exit 1
fi

echo "启动成功: ${URL}/?v=$(date +%s)"

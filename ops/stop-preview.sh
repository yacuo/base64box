#!/usr/bin/env bash
#
# 停止当前预览进程并释放端口。
#
#   bash ops/stop-preview.sh
#   PORT=5000 bash ops/stop-preview.sh
#
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
RUN="$ROOT/.run"
PID_FILE="$RUN/preview.pid"
HOST="${HOST:-127.0.0.1}"
PORT="${PORT:-4173}"
URL="http://${HOST}:${PORT}"

STOPPED=0

pid=""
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
  STOPPED=1
fi
rm -f "$PID_FILE"

# 清理本项目目录下仍占用端口的 vite 进程。
for lp in $(lsof -nP -ti "TCP:${PORT}" -sTCP:LISTEN 2>/dev/null || true); do
  cwd="$(lsof -a -p "$lp" -d cwd -Fn 2>/dev/null | sed -n 's/^n//p' | head -n 1)"
  case "$cwd" in
    "$ROOT"/*)
      kill "$lp" 2>/dev/null || true
      STOPPED=1
      ;;
  esac
done

for _ in $(seq 1 25); do
  [ -z "$(lsof -nP -ti "TCP:${PORT}" -sTCP:LISTEN 2>/dev/null || true)" ] && break
  sleep 0.2
done

if [ "$STOPPED" = 1 ]; then
  echo "已停止预览: ${URL}"
else
  echo "预览未运行"
fi

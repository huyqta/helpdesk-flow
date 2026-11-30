#!/usr/bin/env bash
set -euo pipefail
repo="${1:-.}"
revision="$(git -C "$repo" rev-parse HEAD)"
scratch="$(mktemp -d)"
trap 'rm -rf -- "$scratch"' EXIT
# Clone từ lịch sử đã commit, giúp phát hiện tệp đầu vào vô tình chưa commit.
git clone -q --no-local "$repo" "$scratch/demo"
git -C "$scratch/demo" checkout -q "$revision"
cd "$scratch/demo/starter"
npm ci --offline
npm test
printf 'Đã kiểm tra starter từ commit %s\n' "$revision"

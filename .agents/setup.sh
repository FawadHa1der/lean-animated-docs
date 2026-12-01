#!/usr/bin/env bash
set -euo pipefail

# Ensure non-interactive bash shells (sourced via BASH_ENV) inherit PATH exports.
if [ -f "$HOME/.bashrc" ]; then
  sed -i '/case \$- in/,/esac/d' "$HOME/.bashrc" 2>/dev/null || true
fi

# Install elan (Lean 4 version manager) with the stable toolchain if missing.
if [ ! -x "$HOME/.elan/bin/elan" ]; then
  curl -fsSL https://elan.lean-lang.org/elan-init.sh \
    | sh -s -- -y --default-toolchain stable --no-modify-path
fi

# Persist elan on PATH idempotently for interactive and non-interactive shells.
ELAN_PATH_LINE='export PATH="$HOME/.elan/bin:$PATH"'
touch "$HOME/.bashrc"
grep -qxF "$ELAN_PATH_LINE" "$HOME/.bashrc" || echo "$ELAN_PATH_LINE" >> "$HOME/.bashrc"
export PATH="$HOME/.elan/bin:$PATH"

# Eagerly fetch/activate the Lean toolchain (respects ./lean-toolchain if present,
# otherwise activates the default stable toolchain).
elan --version
lean --version
lake --version

# Install zstd CLI if missing (useful for Lean/Mathlib archive extraction).
if ! command -v zstd >/dev/null 2>&1 && command -v apt-get >/dev/null 2>&1; then
  if [ "$(id -u)" -eq 0 ]; then
    DEBIAN_FRONTEND=noninteractive apt-get update -qq
    DEBIAN_FRONTEND=noninteractive apt-get install -y -qq --no-install-recommends zstd
  elif command -v sudo >/dev/null 2>&1; then
    sudo DEBIAN_FRONTEND=noninteractive apt-get update -qq
    sudo DEBIAN_FRONTEND=noninteractive apt-get install -y -qq --no-install-recommends zstd
  fi
fi

# Install global TypeScript CLI tooling if missing (Node, npm, pnpm, yarn, bun,
# eslint, prettier, Chrome, and Playwright are preinstalled in the cloud image).
if ! command -v tsc >/dev/null 2>&1 || ! command -v tsx >/dev/null 2>&1; then
  npm install -g --no-fund --no-audit typescript tsx
fi

# If web dependencies exist at the repository root, install them automatically.
if [ -f "package.json" ]; then
  if [ -f "pnpm-lock.yaml" ]; then
    pnpm install --frozen-lockfile
  elif [ -f "yarn.lock" ]; then
    yarn install --frozen-lockfile
  elif [ -f "bun.lock" ] || [ -f "bun.lockb" ]; then
    bun install --frozen-lockfile
  elif [ -f "package-lock.json" ]; then
    npm ci --no-fund --no-audit
  else
    npm install --no-fund --no-audit
  fi
fi

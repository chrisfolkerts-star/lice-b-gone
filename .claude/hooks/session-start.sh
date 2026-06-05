#!/bin/bash
# SessionStart hook for Claude Code on the web.
# Installs dependencies so linters/builds work in fresh remote containers.
set -euo pipefail

# Only run in the remote (web) environment.
if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

cd "$CLAUDE_PROJECT_DIR"

# Install npm dependencies. `npm install` is preferred over `npm ci` so the
# cached container state can be reused across runs. Idempotent and non-interactive.
npm install --no-fund --no-audit

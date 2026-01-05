#!/bin/bash

# .env.local 파일 로드
ENV_FILE="/Users/hansejun/Desktop/claude-pratice/starter-kit/.env.local"

if [ -f "$ENV_FILE" ]; then
  export $(grep -v '^#' "$ENV_FILE" | xargs)
fi

# 실제 hook 스크립트 실행
exec node /Users/hansejun/Desktop/claude-pratice/starter-kit/.claude/hooks/slack-notifier.js

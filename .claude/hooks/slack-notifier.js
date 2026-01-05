#!/usr/bin/env node

/**
 * Claude Code Hook - Slack 알림 전송
 *
 * 환경 변수:
 * - SLACK_WEBHOOK_URL: Slack Incoming Webhook URL
 * - CLAUDE_PROJECT_DIR: Claude 프로젝트 디렉토리 (자동 제공)
 */

import https from 'https';
import { URL } from 'url';

// stdin으로부터 JSON 데이터 읽기
let inputData = '';

process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => {
  inputData += chunk;
});

process.stdin.on('end', () => {
  try {
    const hookData = JSON.parse(inputData);
    sendSlackNotification(hookData);
  } catch (error) {
    console.error(`JSON 파싱 오류: ${error.message}`);
    process.exit(1); // Non-blocking error
  }
});

/**
 * Slack 알림 전송 함수
 */
function sendSlackNotification(hookData) {
  const webhookUrl = process.env.SLACK_WEBHOOK_URL;

  if (!webhookUrl) {
    console.error('SLACK_WEBHOOK_URL 환경 변수가 설정되지 않았습니다.');
    process.exit(1);
  }

  // 메시지 포맷팅
  const message = formatMessage(hookData);

  // Slack 페이로드 구성
  const payload = JSON.stringify({
    text: message,
    username: 'Claude Code Bot',
    icon_emoji: ':robot_face:',
  });

  // Webhook URL 파싱
  const url = new URL(webhookUrl);

  const options = {
    hostname: url.hostname,
    port: 443,
    path: url.pathname + url.search,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(payload),
    },
  };

  const req = https.request(options, (res) => {
    let responseBody = '';

    res.on('data', (chunk) => {
      responseBody += chunk;
    });

    res.on('end', () => {
      if (res.statusCode === 200) {
        console.log('Slack 알림 전송 성공');
        process.exit(0); // Success
      } else {
        console.error(
          `Slack 알림 전송 실패: ${res.statusCode} - ${responseBody}`
        );
        process.exit(1); // Non-blocking error
      }
    });
  });

  req.on('error', (error) => {
    console.error(`Slack 요청 오류: ${error.message}`);
    process.exit(1);
  });

  req.write(payload);
  req.end();
}

/**
 * Hook 데이터를 Slack 메시지로 포맷팅
 */
function formatMessage(hookData) {
  const { hook_event_name, session_id, cwd, message } = hookData;

  const timestamp = new Date().toLocaleString('ko-KR', {
    timeZone: 'Asia/Seoul',
  });
  const projectDir = process.env.CLAUDE_PROJECT_DIR || cwd || 'Unknown';
  const projectName = projectDir.split('/').pop();

  let slackMessage = `*[Claude Code ${hook_event_name}]*\n`;
  slackMessage += `프로젝트: \`${projectName}\`\n`;
  slackMessage += `시간: ${timestamp}\n`;
  slackMessage += `세션 ID: \`${session_id?.substring(0, 8)}...\`\n`;

  if (hook_event_name === 'Notification') {
    slackMessage += `\n*알림*\n`;
    if (message) {
      slackMessage += `메시지: ${message}\n`;
    }
  } else if (hook_event_name === 'Stop') {
    slackMessage += `\n*작업 완료*\n`;
    slackMessage += `Claude Code가 응답을 완료했습니다.\n`;
  }

  return slackMessage;
}

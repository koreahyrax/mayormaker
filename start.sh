#!/bin/bash
# 서울시장메이커 로컬 실행 (ES 모듈은 file:// 로 열면 동작하지 않습니다)
cd "$(dirname "$0")"
PORT="${1:-8080}"
echo ""
echo "  서울시장메이커 실행 중..."
echo "  브라우저에서 아래 주소를 열어 주세요:"
echo ""
echo "    http://127.0.0.1:${PORT}"
echo "    http://localhost:${PORT}"
echo ""
echo "  종료: Ctrl+C"
echo ""
python3 -m http.server "$PORT" --bind 127.0.0.1

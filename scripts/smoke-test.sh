#!/usr/bin/env bash
# Poora docker stack chalne ke baad: nginx -> backend -> mongo ka end-to-end check
set -euo pipefail
BASE="${BASE:-http://localhost:3000}"

echo "1) health"
curl -fsS "$BASE/api/health" >/dev/null && echo "  ok"

echo "2) create"
ID=$(curl -fsS -X POST "$BASE/api/notes" -H "Content-Type: application/json" \
  -d '{"title":"smoke","content":"test"}' | sed -E 's/.*"_id":"([^"]+)".*/\1/')
echo "  id=$ID"

echo "3) list contains note"
curl -fsS "$BASE/api/notes" | grep -q "$ID" && echo "  ok"

echo "4) update"
curl -fsS -X PUT "$BASE/api/notes/$ID" -H "Content-Type: application/json" \
  -d '{"title":"smoke2","content":"updated"}' | grep -q "smoke2" && echo "  ok"

echo "5) delete"
curl -fsS -X DELETE "$BASE/api/notes/$ID" >/dev/null && echo "  ok"

echo "6) backend directly published nahi hona chahiye"
if curl -fsS --max-time 2 http://localhost:5000/api/health >/dev/null 2>&1; then
  echo "  FAIL: backend exposed hai"; exit 1
else
  echo "  ok (5000 band hai)"
fi

echo "ALL PASSED"
#!/usr/bin/env bash
# demo_upload.sh - simple uploader to the backend
# usage: ./scripts/demo_upload.sh /path/to/file.txt

set -euo pipefail

if [ $# -ne 1 ]; then
  echo "Usage: $0 /path/to/file"
  exit 2
fi

FILE="$1"
API="http://localhost:8000"
API_KEY="demo-admin-key"

echo "Uploading ${FILE} to ${API}/upload ..."
curl -s -X POST -H "x-api-key: ${API_KEY}" -F "file=@${FILE}" "${API}/upload" | jq || true

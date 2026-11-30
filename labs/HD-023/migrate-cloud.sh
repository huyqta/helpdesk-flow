#!/usr/bin/env bash
set -euo pipefail

: "${PROJECT_ID:?Đặt PROJECT_ID trước khi chạy}"
: "${REGION:?Đặt REGION trước khi chạy}"
: "${DIGEST:?Đặt DIGEST ở dạng URL image@sha256}"
[[ "$DIGEST" =~ @sha256:[0-9a-f]{64}$ ]]
runtime="helpdesk-runtime@$PROJECT_ID.iam.gserviceaccount.com"
connection="$(gcloud sql instances describe helpdesk-flow-lab --project "$PROJECT_ID" --format='value(connectionName)')"
# Giá trị DATABASE_URL lấy từ Secret Manager. Không cho giá trị vào dòng lệnh.
gcloud run jobs deploy helpdesk-migrate-lab --project "$PROJECT_ID" --region "$REGION" \
  --image "$DIGEST" --service-account "$runtime" --set-cloudsql-instances "$connection" \
  --set-env-vars "PGHOST=/cloudsql/$connection" --set-secrets DATABASE_URL=helpdesk-database-url:latest \
  --command node --args scripts/migrate.mjs --tasks 1 --max-retries 0
gcloud run jobs execute helpdesk-migrate-lab --project "$PROJECT_ID" --region "$REGION" --wait

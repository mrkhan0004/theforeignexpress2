#!/usr/bin/env bash
set -euo pipefail

# Daily Database Backup Script (cron: 0 2 * * * /path/to/backend/backup_db.sh)
BACKUP_DIR="${BACKUP_DIR:-./backups}"
STAMP="$(date +%Y%m%d_%H%M%S)"
mkdir -p "$BACKUP_DIR"

if [[ "${DATABASE_URL:-}" == postgresql://* ]]; then
  pg_dump "$DATABASE_URL" | gzip > "$BACKUP_DIR/tfe_pg_${STAMP}.sql.gz"
elif [[ "${DATABASE_URL:-}" == mysql* ]]; then
  # Set MYSQL_HOST, MYSQL_USER, MYSQL_PWD, MYSQL_DB in environment
  mysqldump -h "${MYSQL_HOST:-localhost}" -u "${MYSQL_USER:-root}" "${MYSQL_DB:-theforeignexpress}" | gzip > "$BACKUP_DIR/tfe_mysql_${STAMP}.sql.gz"
else
  DB_FILE="${SQLITE_PATH:-./theforeignexpress.db}"
  sqlite3 "$DB_FILE" ".backup '$BACKUP_DIR/tfe_sqlite_${STAMP}.db'"
  gzip -f "$BACKUP_DIR/tfe_sqlite_${STAMP}.db"
fi

# Retain last 14 days of backups
find "$BACKUP_DIR" -type f -mtime +14 -delete
echo "Backup completed: $STAMP"

# Load environment variables and export them
set -a
source .env
set +a

echo "========== ENVIRONMENT CHECK =========="
echo "MYSQL_DATABASE=$MYSQL_DATABASE"
echo "MYSQL_USER=$MYSQL_USER"

if [ -n "$MYSQL_PASSWORD" ]; then
  echo "MYSQL_PASSWORD is loaded"
else
  echo "MYSQL_PASSWORD is EMPTY"
fi

echo "========== MYSQL LOGIN TEST =========="

docker exec \
  -e MYSQL_PWD="$MYSQL_PASSWORD" \
  truckplan-ai-mysql \
  mysql -h 127.0.0.1 \
  -u "$MYSQL_USER" \
  "$MYSQL_DATABASE" \
  -e "SELECT DATABASE(), CURRENT_USER();"
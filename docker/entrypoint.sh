#!/bin/sh

set -e

PORT="${PORT:-10000}"

sed -i "s/10000/${PORT}/g" /etc/apache2/ports.conf
sed -i "s/10000/${PORT}/g" /etc/apache2/sites-available/000-default.conf

php artisan storage:link || true
php artisan config:clear

DB_FILE="${DB_DATABASE:-database/database.sqlite}"
mkdir -p "$(dirname "$DB_FILE")"
touch "$DB_FILE"

php artisan migrate --force

# Migrations run as root; Apache (www-data) must be able to write the database.
chown -R www-data:www-data storage bootstrap/cache database "$(dirname "$DB_FILE")"
chmod -R 775 storage bootstrap/cache database

exec apache2-foreground

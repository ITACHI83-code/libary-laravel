#!/bin/sh

set -e

PORT="${PORT:-10000}"

sed -i "s/10000/${PORT}/g" /etc/apache2/ports.conf
sed -i "s/10000/${PORT}/g" /etc/apache2/sites-available/000-default.conf

mkdir -p storage/app/database
touch storage/app/database/database.sqlite

chown -R www-data:www-data storage bootstrap/cache database
chmod -R 775 storage bootstrap/cache database

php artisan storage:link || true
php artisan config:clear

php artisan migrate --force

exec apache2-foreground

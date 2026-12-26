#!/bin/sh

set -e

PORT="${PORT:-10000}"

sed -i "s/10000/${PORT}/g" /etc/apache2/ports.conf
sed -i "s/10000/${PORT}/g" /etc/apache2/sites-available/000-default.conf

php artisan storage:link || true
php artisan config:clear

exec apache2-foreground

#!/bin/sh

chown -R www-data:www-data /var/www/html/storage  bootstrap/cache
chmod -R 775 /var/www/html/storage
chmod -R 775  bootstrap/cache
exec "$@"

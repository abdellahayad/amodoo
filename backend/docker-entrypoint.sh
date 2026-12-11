#!/bin/sh

chmod -R 2775 /var/www/html/storage
chmod -R 2775  bootstrap/cache
chown -R www-data:www-data /var/www/html/storage  bootstrap/cache
exec "$@"

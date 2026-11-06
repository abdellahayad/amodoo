#!/bin/sh

# beta solution for runing the broadcasting system 
php artisan queue:work &
php artisan reverb:start --debug &
exec "$@"

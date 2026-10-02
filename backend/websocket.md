first thing we install reverb package that we will be using to work with websocket 

php artisan install:broadcasting --reverb

php artisan reverb:start


Laravel application
       │
       │
       ├── HTTP :8000
       │
       └── Reverb :8080


2. Create a broadcast event
php artisan make:event MessageSent
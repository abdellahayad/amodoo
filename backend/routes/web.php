<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\SocialAuthController;

Route::get('/', function () {
    return view('welcome');
});



Route::get('/auth/{provider}/redirect', [SocialAuthController::class, 'redirect']);
// Route::post('/broadcasting/auth', function () {
//     return "hello world";
// });
Route::get('/auth/{provider}/callback', [SocialAuthController::class, 'callback']);


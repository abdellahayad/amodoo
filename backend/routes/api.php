<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\RoleController;

Route::get('/admin/roles', [RoleController::class, 'index']);
Route::get('/admin/roles/{role}', [RoleController::class, 'show']);
Route::put('/admin/roles/{role}/permissions', [RoleController::class, 'updatePermissions']);


Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);


Route::middleware('auth:sanctum')->group(function() {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    Route::get('/profile', [ProfileController::class, 'show']);
    Route::put('/profile', [ProfileController::class, 'update']);
    Route::put('/profile/password', [ProfileController::class, 'changePassword']);
    Route::post('/profile/avatar', [ProfileController::class, 'avatar']);

    // i add this route for admin users management *mohidbel
    Route::apiResource('admin/users', UserController::class);
});

Route::get('/users/{user}', [ProfileController::class, 'publicProfile']);


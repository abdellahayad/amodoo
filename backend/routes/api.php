<?php

use App\Http\Controllers\Api\FileController;
use App\Http\Controllers\Api\ItineraryItemController;
use App\Http\Controllers\Api\TripController;
use App\Http\Controllers\Api\TripMemberController;
use App\Http\Controllers\ChannelMembersController;
use App\Http\Controllers\ChannelsController;
use App\Http\Controllers\freindsController;
use App\Http\Controllers\MessagesController;
use App\Http\Controllers\NotificationsController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Auth\TwoFactorController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\PasswordResetController;


Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/login/verify-2fa', [TwoFactorController::class, 'verify']);

Route::get('/ping', function () {
    return response()->json(['message' => 'Laravel is connected!']);
});

// ==== Trips Api ====
Route::apiResource('trips', TripController::class);
Route::get('users/{user}/trips/stats', [TripController::class, 'tripStats']);

// ==== itinerary Api ====
Route::apiResource('trips.itinerary', ItineraryItemController::class);

// ==== Trip member Api ====
Route::apiResource('trips.members', TripMemberController::class)->except(['index']);

// ==== Files Api ====
Route::get('/{type}/{id}/files', [FileController::class, 'index'])
    ->where('type', 'trips|itinerary-items|users');
Route::post('/{type}/{id}/files', [FileController::class, 'store'])
    ->where('type', 'trips|itinerary-items|users');
Route::get('/files/{file}/download', [FileController::class, 'download']);
Route::delete('/files/{file}', [FileController::class, 'destroy']);

Route::middleware('auth:sanctum')->group(function() {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    Route::get('/profile', [ProfileController::class, 'show']);
    Route::put('/profile', [ProfileController::class, 'update']);
    Route::put('/profile/password', [ProfileController::class, 'changePassword']);
    Route::post('/profile/avatar', [ProfileController::class, 'avatar']);


    Route::post('/2fa/setup', [TwoFactorController::class, 'setup']);
    Route::post('/2fa/confirm', [TwoFactorController::class, 'confirm']);
    Route::post('/2fa/disable', [TwoFactorController::class, 'disable']);

    // ****************** Messages
    Route::get('/messages/{type}/{id}', [MessagesController::class, 'index']);
    Route::post('/message', [MessagesController::class, 'store']);
    
    
    // ****************** channels
    Route::get('/channels', [ChannelsController::class, 'index']);
    Route::post('/channels', [ChannelsController::class, 'store']);
    Route::delete('/channels/{id}', [ChannelsController::class, 'destroy']);       
    
    // ****************** channels
    Route::get('/members/{channel_id}', [ChannelMembersController::class, 'index']);
    Route::post('/members', [ChannelMembersController::class, 'store']);
    Route::delete('/members/{id}', [ChannelMembersController::class, 'destroy']);
    
    // ****************** freinds
    Route::get('/friends', [freindsController::class, 'index']);
    Route::post('/friends', [freindsController::class, 'store']);
    Route::delete('/friends/{id}', [freindsController::class, 'destroy']);
    
    // ****************** Notifications
    Route::get('/notifications', [NotificationsController::class, 'index'])->middleware('auth');
    Route::post('/notifications', [NotificationsController::class, 'store']);
    Route::delete('/notifications', [NotificationsController::class, 'destroy']);

    });

Route::get('/users/{user}', [ProfileController::class, 'publicProfile']);

Route::middleware('throttle:5,1')->group(function () {
    Route::post('/forgot-password', [PasswordResetController::class, 'sendCode']);
    Route::post('/verify-reset-code', [PasswordResetController::class, 'verifyCode']);
    Route::post('/reset-password', [PasswordResetController::class, 'resetPassword']);
});

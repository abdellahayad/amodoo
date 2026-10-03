<?php

use App\Http\Controllers\Api\ItineraryItemController;
use App\Http\Controllers\Api\TripController;
use App\Http\Controllers\Api\TripMemberController;
use App\Http\Controllers\ChannelMembersController;
use App\Http\Controllers\ChannelsController;
use App\Http\Controllers\freindsController;
use App\Http\Controllers\MessagesController;
use App\Http\Controllers\NotificationsController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\PasswordResetController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// ****************** trips
// Route::apiResource('trips', TripController::class);
Route::get('trips/{userId}', [TripController::class, 'tripsByOwnerId']);
Route::post('trips', [TripController::class, 'store']);
Route::put('trips/{trip}', [TripController::class, 'update']);
Route::delete('trips/{trip}', [TripController::class, 'destroy']);
Route::get('users/{user}/trips/stats', [TripController::class, 'tripStats']);

// ****************** trips itinerary
Route::get('trips/{trip}/itinerary', [ItineraryItemController::class, 'show']);
Route::post('trips/{trip}/itinerary', [ItineraryItemController::class, 'store']);
Route::put('trips/{trip}/itinerary/{itinerary}', [ItineraryItemController::class, 'update']);
// ****************** trips members
Route::get('users/{user}/trips/joined', [TripMemberController::class, 'joinedTrips']);

Route::middleware('auth:sanctum')->group(function() {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    Route::get('/profile', [ProfileController::class, 'show']);
    Route::put('/profile', [ProfileController::class, 'update']);
    Route::put('/profile/password', [ProfileController::class, 'changePassword']);
    Route::post('/profile/avatar', [ProfileController::class, 'avatar']);
    // ****************** Messages
    Route::get('/messages/{type}/{id}', [MessagesController::class, 'index'])->middleware('auth');
    Route::post('/message', [MessagesController::class, 'store'])->middleware('auth');
    
    
    // ****************** channels
    Route::get('/channels', [ChannelsController::class, 'index'])->middleware('auth');
    Route::post('/channels', [ChannelsController::class, 'store'])->middleware('auth');
    Route::delete('/channels/{id}', [ChannelsController::class, 'destroy'])->middleware('auth');       
    
    // ****************** channel members
    Route::get('/members/{channel_id}', [ChannelMembersController::class, 'index'])->middleware('auth');
    Route::post('/members', [ChannelMembersController::class, 'store'])->middleware('auth');
    Route::delete('/members/{id}', [ChannelMembersController::class, 'destroy'])->middleware('auth');
    
    // ****************** freinds
    Route::get('/friends', [freindsController::class, 'index'])->middleware('auth');
    Route::post('/friends', [freindsController::class, 'store'])->middleware('auth');
    Route::delete('/friends/{id}', [freindsController::class, 'destroy'])->middleware('auth');
    
    // ****************** Notifications
    Route::get('/notifications', [NotificationsController::class, 'index'])->middleware('auth');
    Route::post('/notifications', [NotificationsController::class, 'store'])->middleware('auth');
    Route::delete('/notifications', [NotificationsController::class, 'destroy'])->middleware('auth');

    

    
});

Route::get('/users/{user}', [ProfileController::class, 'publicProfile']);

Route::middleware('throttle:5,1')->group(function () {
    Route::post('/forgot-password', [PasswordResetController::class, 'sendCode']);
    Route::post('/verify-reset-code', [PasswordResetController::class, 'verifyCode']);
    Route::post('/reset-password', [PasswordResetController::class, 'resetPassword']);
});

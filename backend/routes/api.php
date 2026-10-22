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
use App\Http\Controllers\Auth\TwoFactorController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\PasswordResetController;
use App\Models\Trip;
use App\Http\Controllers\UserController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\AdminDashboardController;
use App\Http\Controllers\AdminTripController;

// Route::get('/admin/roles', [RoleController::class, 'index']);
// Route::get('/admin/roles/{role}', [RoleController::class, 'show']);
// Route::put('/admin/roles/{role}/permissions', [RoleController::class, 'updatePermissions']);

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/token', [AuthController::class, 'token']);
Route::post('/login/verify-2fa', [TwoFactorController::class, 'verify']);

Route::get('/ping', function () {
    return response()->json(['message' => 'Laravel is connected!']);
});
 // ****************** Trips    
    Route::get('/trips/stats',    [TripController::class, 'stats']);
    Route::get('/trips/joined',   [TripMemberController::class, 'joinedTrips']);
    Route::apiResource('trips', TripController::class);

Route::middleware('auth:sanctum')->group(function() {
    Route::get('/admin/stats', [AdminDashboardController::class, 'index']);
    Route::get('/admin/trips', [AdminTripController::class, 'index']);
    Route::get('/admin/trips/{trip}', [AdminTripController::class, 'show']);
    Route::put('/admin/trips/{trip}', [AdminTripController::class, 'update']);
    Route::delete('/admin/trips/{trip}', [AdminTripController::class, 'destroy']);
    Route::apiResource('admin/users', UserController::class);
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
    Route::post('/notifications', [NotificationsController::class, 'store'])->middleware('auth');
    Route::delete('/notifications', [NotificationsController::class, 'destroy'])->middleware('auth');

   

    // ****************** Trip Itinirary
    Route::apiResource('trips.itinerary', ItineraryItemController::class)->except(['show']);

    // ****************** Trip Members
    Route::apiResource('trips.members', TripMemberController::class)->except(['show']);
});

Route::get('/users/{user}', [ProfileController::class, 'publicProfile']);

Route::middleware('throttle:5,1')->group(function () {
    Route::post('/forgot-password', [PasswordResetController::class, 'sendCode']);
    Route::post('/verify-reset-code', [PasswordResetController::class, 'verifyCode']);
    Route::post('/reset-password', [PasswordResetController::class, 'resetPassword']);
});

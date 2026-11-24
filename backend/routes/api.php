<?php
use App\Http\Controllers\Workspace\ItineraryItemController;
use App\Http\Controllers\TripController;
use App\Http\Controllers\Workspace\TripMemberController;
use App\Http\Controllers\ChannelMembersController;
use App\Http\Controllers\ChannelsController;
use App\Http\Controllers\friendsController;
use App\Http\Controllers\MessagesController;
use App\Http\Controllers\NotificationsController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Auth\TwoFactorController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\PasswordResetController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\Admin\AdminTripController;
use App\Http\Controllers\FriendsRequestController;
use App\Http\Controllers\TripCards;
use App\Http\Controllers\InvitationSystem\TripInvitaion;

Route::post('/register', [AuthController::class, 'register']);
Route::get('/me', [AuthController::class, 'me']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/login/verify-2fa', [TwoFactorController::class, 'verify']);

Route::get('/ping', function () {
    return response()->json(['message' => 'Laravel is connected!']);
});
// compent by yadib until we add trip

// ****************** Trips    
// Route::get('/trips/stats',    [TripController::class, 'stats']);
// Route::get('/trips/joined',   [TripMemberController::class, 'joinedTrips']);
// Route::apiResource('trips', TripController::class);

Route::middleware(['auth:sanctum', 'not.banned'])->group(function () {

    // admin --
    Route::get('/admin/stats', [AdminDashboardController::class, 'index']);
    Route::apiResource('admin/users', UserController::class);
    Route::post('/admin/users/{user}/ban', [UserController::class, 'ban']);
    Route::delete('/admin/users/{user}', [UserController::class, 'destroy']);
    Route::get('/admin/trips/{trip}/members', [AdminTripController::class, 'members']);
    Route::delete('/admin/trips/{trip}/members/{membership}', [AdminTripController::class, 'removeMember']);
    Route::get('/admin/trips', [AdminTripController::class, 'index']);
    Route::delete('/admin/trips/{trip}', [AdminTripController::class, 'destroy']);
    //----

    Route::apiResource('trip/cards', TripCards::class);
    Route::apiResource('trip/invite', TripInvitaion::class);
    Route::delete(
        'trip/invite/{tripId}/{userId}',
        [TripInvitaion::class, 'destroy']
    );


    Route::apiResource('friends/requests', FriendsRequestController::class);

    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('/profile', [ProfileController::class, 'show']);
    Route::put('/profile', [ProfileController::class, 'update']);
    Route::put('/profile/password', [ProfileController::class, 'changePassword']);
    Route::post('/profile/avatar', [ProfileController::class, 'avatar']);


    Route::post('/2fa/setup', [TwoFactorController::class, 'setup']);
    Route::post('/2fa/confirm', [TwoFactorController::class, 'confirm']);
    Route::post('/2fa/disable', [TwoFactorController::class, 'disable']);

    // ****************** Trips
    Route::get('/trips/joined', [TripMemberController::class, 'joinedTrips']);
    Route::apiResource('trips', TripController::class);
    // Route::get('trips/joined', [TripMemberController::class, 'joinedTrips']);

    // ****************** Trip workspace: itinerary and crew
    Route::get('/trips/{trip}/itinerary', [ItineraryItemController::class, 'index']);
    Route::post('/trips/{trip}/itinerary', [ItineraryItemController::class, 'store']);
    Route::put('/trips/{trip}/itinerary/{item}', [ItineraryItemController::class, 'update']);
    Route::delete('/trips/{trip}/itinerary/{item}', [ItineraryItemController::class, 'destroy']);

    Route::get('/trips/{trip}/members', [TripMemberController::class, 'index']);
    Route::post('/trips/{trip}/members', [TripMemberController::class, 'store']);
    Route::put('/trips/{trip}/members/{member}', [TripMemberController::class, 'update']);
    Route::delete('/trips/{trip}/members/{member}', [TripMemberController::class, 'destroy']);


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

    // ****************** friends
    Route::get('/friends', [friendsController::class, 'index']);
    Route::post('/friends', [friendsController::class, 'store']);
    Route::delete('/friends/{id}', [friendsController::class, 'destroy']);

    // ****************** Notifications
    Route::get('/notifications', [NotificationsController::class, 'index'])->middleware('auth');
    Route::post('/notifications', [NotificationsController::class, 'store'])->middleware('auth');
    Route::delete('/notifications/{id}', [NotificationsController::class, 'destroy'])->middleware('auth');



    // compent by yadib until we add trip

    // ****************** Trip Members
    Route::apiResource('trips.members', TripMemberController::class)->except(['show']);

    // // ****************** Trip Members
    // Route::apiResource('trips.members', TripMemberController::class)->except(['show']);


    Route::get('/users/{id}', [ProfileController::class, 'publicProfile']);
});


Route::middleware('throttle:5,1')->group(function () {
    Route::post('/forgot-password', [PasswordResetController::class, 'sendCode']);
    Route::post('/verify-reset-code', [PasswordResetController::class, 'verifyCode']);
    Route::post('/reset-password', [PasswordResetController::class, 'resetPassword']);
});

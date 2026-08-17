<?php

use App\Http\Controllers\Api\ItineraryItemController;
use App\Http\Controllers\Api\TripController;
use App\Http\Controllers\Api\TripMemberController;
use App\Http\Controllers\Api\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


Route::get('/ping', function () {
    return response()->json(['message' => 'Laravel is connected!']);
});

// ==== Trips Api ====
Route::apiResource('trips', TripController::class);

// ==== itinerary Api ====
Route::apiResource('trips.itinerary', ItineraryItemController::class)->shallow()
        ->only(['index', 'store', 'update', 'destroy']);

// ==== Trip member Api ====
Route::apiResource('trips.members', TripMemberController::class)->shallow()
        ->only(['index', 'store', 'update', 'destroy']);

// ==== User avatar Api ====
Route::get('users/{user}', [UserController::class, 'show']);
Route::post('users/{user}/avatar', [UserController::class, 'uploadAvatar']);
Route::delete('users/{user}/avatar', [UserController::class, 'deleteAvatar']);

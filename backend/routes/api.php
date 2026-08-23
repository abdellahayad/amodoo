<?php

use App\Http\Controllers\Api\FileController;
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
Route::get('users/{user}/trips/stats', [TripController::class, 'tripStats']);

// ==== itinerary Api ====
Route::apiResource('trips.itinerary', ItineraryItemController::class);
Route::get('itinerary', [ItineraryItemController::class, 'all']);

// ==== Trip member Api ====
Route::apiResource('trips.members', TripMemberController::class);

// ==== User avatar Api ====
Route::get('users/{user}', [UserController::class, 'show']);
Route::post('users/{user}/avatar', [UserController::class, 'uploadAvatar']);
Route::delete('users/{user}/avatar', [UserController::class, 'deleteAvatar']);

// ==== Files Api ====
Route::get('/{type}/{id}/files', [FileController::class, 'index'])
    ->where('type', 'trips|itinerary-items|users');
Route::post('/{type}/{id}/files', [FileController::class, 'store'])
    ->where('type', 'trips|itinerary-items|users');
Route::get('/files/{file}/download', [FileController::class, 'download']);
Route::delete('/files/{file}', [FileController::class, 'destroy']);
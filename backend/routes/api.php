<?php

use App\Http\Controllers\Api\TripController;
use App\Models\ItineraryItems;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


Route::get('/ping', function () {
    return response()->json(['message' => 'Laravel is connected!']);
});

Route::get('/trips', [TripController::class, 'index']);
Route::post('/trips', [TripController::class, 'store']);
Route::get('/trips/{id}', [TripController::class, 'show']);
Route::put('/trips/{id}', [TripController::class, 'update']);
Route::delete('/trips/{id}', [TripController::class, 'destroy']);

Route::get('/itinerary', [ItineraryItems::class, 'index']);
Route::get('/itinerary', [ItineraryItems::class, 'store']);
Route::get('/itinerary', [ItineraryItems::class, 'show']);
Route::get('/itinerary', [ItineraryItems::class, 'update']);
Route::get('/itinerary', [ItineraryItems::class, 'delete']);



// Route::get('/trip-member', function() {
//     return response()->json(['message' => "trip_member api"]);
// });
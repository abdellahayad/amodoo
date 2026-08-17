<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ItineraryItems;
use App\Models\Trip;
use GuzzleHttp\RetryMiddleware;
use Illuminate\Http\Request;

class ItineraryItemController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Trip $trip)
    {
        $itineraryies = ItineraryItems::where('trip_id', $trip->id)->get();
        return response()->json($itineraryies);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request, Trip $trip)
    {
        $validated = $request->validate([
            'trip_id' => 'required|exists:trips,id',
            'day_number' => 'required|integer|min:1',
            'title' => 'required|string|max:255',
            'category' => 'required|in:place,food,lodging,activity,transport',
            'location_name' => 'required|string|max:255',
            'position' => 'required|integer|min:1',
            'note' => 'nullable|string|max:255',
            'created_by' => 'required|exists:users,id'
        ]);

        $itinerary = ItineraryItems::create($validated);
        return response()->json([
            'message' => 'Itinerary Item created successfully.',
            'data' => $itinerary
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $itinerary = ItineraryItems::findOrFail($id);
        $validated = $request->validate([
            'trip_id' => 'required|exists:trips,id',
            'day_number' => 'required|integer|min:1',
            'title' => 'required|string|max:255',
            'category' => 'required|in:place,food,lodging,activity,transport',
            'location_name' => 'required|string|max:255',
            'position' => 'required|integer|min:1',
            'note' => 'nullable|string|max:255',
            'created_by' => 'required|exists:users,id'
        ]);

        $itinerary->update($validated);
        return response()->json([
            'message' => 'Itinerary Item updated successfully.',
            'data' => $itinerary
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $itinerary = ItineraryItems::findOrFail($id);
        $itinerary->delete();
        return response()->json([
            'message' => 'Itinerary Item deleted successfully.',
        ]);
    }
}

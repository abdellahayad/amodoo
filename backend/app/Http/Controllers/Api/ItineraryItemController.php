<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ItineraryItems;
use App\Models\Trip;
use Illuminate\Http\Request;

class ItineraryItemController extends Controller
{
    public function store(Request $request, Trip $trip)
    {
        $validated = $request->validate([
            'day_number'    => 'required|integer|min:1',
            'location_name' => 'required|string',
            'detail'        => 'required|string',
            'start_time'    => 'nullable|date_format:H:i:s',
        ]);

        $validated['trip_id'] = $trip->id;
        $itinerary = ItineraryItems::create($validated);

        return response()->json([
            'message' => 'itinerary created successfully',
            'data' => $itinerary,
        ], 201);
    }

    public function show(Trip $trip)
    {
        $items = ItineraryItems::where('trip_id', $trip->id)
            ->get()
            ->groupBy('day_number')
            ->values();

        return response()->json($items);
    }

    public function update(Request $request, Trip $trip, ItineraryItems $itinerary)
    {
        $validated = $request->validate([
            'day_number'    => 'sometimes|integer|min:1',
            'location_name' => 'sometimes|string',
            'detail'        => 'sometimes|string',
            'start_time'    => 'nullable|date_format:H:i:s',
        ]);

        $itinerary->update($validated);

        return response()->json([
            'message' => 'itinerary updated successfully.',
            'data' => $itinerary,
        ]);
    }
}

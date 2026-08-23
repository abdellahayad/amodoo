<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Trip;
use App\Models\TripMember;
use App\Models\User;
use Illuminate\Http\Request;

class TripController extends Controller
{

    public function index()
    {
        $trips = Trip::select('id', 'title', 'destination', 'start_date', 'end_date', 'owner_id')->get();
        return response()->json($trips);
    }


    public function store(Request $request)
    {
        $validated = $request->validate([
                'title' => 'required | string | max:255',
                'destination' => 'required | string | max:255',
                'start_date' => ['required', 'date_format:Y-m-d', 'after_or_equal:today'],
                'end_date' => ['required', 'date_format:Y-m-d', 'after:start_date'],
                'owner_id' => ['required', 'exists:users,id'],
            ]);

        $trips = Trip::create($validated);

        return response()->json([
            'message' => 'Trip created successfully.',
            'data' => $trips
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $trip = Trip::findOrFail($id);
        return response()->json([
            'message' => "trip retrieved successfully.",
            'data' => $trip
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $trip = Trip::findOrFail($id);
        
        $validated = $request->validate([
                'title' => 'required | string | max:255',
                'destination' => 'required | string | max:255',
                'start_date' => ['required', 'date_format:Y-m-d', 'after_or_equal:today'],
                'end_date' => ['required', 'date_format:Y-m-d', 'after:start_date'],
                'owner_id' => ['required', 'exists:users,id'],
            ]);

        $trip->update($validated);

        return response()->json([
            'message' => "trip updated successfully.",
            'data' => $trip,
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $trip = Trip::findOrFail($id);
        $trip->delete();
        return response()->json([
            'message' => "trip deleted successfully.",
        ]);
    }

    public function tripStats(string $id)
    {
        $hostedIds = Trip::where('owner_id', $id)->pluck('id');
        $hosted = $hostedIds->count();

        $joined = TripMember::where('user_id', $id)
            ->whereNotIn('trip_id', $hostedIds)
            ->count();

        return response()->json([
            'total' => $hosted + $joined,
            'hosted' => $hosted,
            'joined' => $joined,
        ]);
    }
}

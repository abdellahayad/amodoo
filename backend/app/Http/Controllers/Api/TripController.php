<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Trip;
use App\Models\TripMember;
use Illuminate\Http\Request;

class TripController extends Controller
{
    public function index()
    {
        $trips = Trip::select('id', 'title', 'destination', 'crew', 'visibility', 'stat', 'cover', 'day_number', 'start_date', 'end_date', 'owner_id')->get();

        return response()->json($trips);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required | string | max:255',
            'destination' => 'required | string | max:255',
            'crew' => 'required | integer',
            'visibility' => 'required | in:public,private',
            'stat' => 'in:all,planning,confirmed,past',
            'cover' => 'required|image|mimes:jpeg,png,jpg,gif|max:2048',
            'day_number' => 'required',
            'start_date' => ['required', 'date_format:Y-m-d', 'after_or_equal:today'],
            'end_date' => ['required', 'date_format:Y-m-d', 'after:start_date'],
            'owner_id' => ['required', 'exists:users,id'],
        ]);

        if ($request->hasFile('cover')) {
            $validated['cover'] = $request->file('cover')->store('photos', 'public');
        }
        $trips = Trip::create($validated);

        return response()->json([
            'message' => 'Trip created successfully.',
            'data' => $trips,
        ], 201);
    }

    public function show(string $id)
    {
        $trip = Trip::findOrFail($id);

        return response()->json([
            'message' => 'trip retrieved successfully.',
            'data' => $trip,
        ]);
    }

    public function update(Request $request, string $id)
    {
        $trip = Trip::findOrFail($id);

        $validated = $request->validate([
            'title' => 'sometimes | string | max:255',
            'destination' => 'sometimes | string | max:255',
            'crew' => 'sometimes | integer',
            'visibility' => 'sometimes | in:public,private',
            'stat' => 'sometimes | in:all,planning,confirmed,past',
            'cover' => 'sometimes|image|mimes:jpeg,png,jpg,gif|max:2048',
            'start_date' => ['sometimes', 'date_format:Y-m-d', 'after_or_equal:today'],
            'end_date' => ['sometimes', 'date_format:Y-m-d', 'after:start_date'],
            'owner_id' => ['sometimes', 'exists:users,id'],
        ]);

        $trip->update($validated);

        return response()->json([
            'message' => 'trip updated successfully.',
            'data' => $trip,
        ]);
    }

    public function destroy(string $id)
    {
        $trip = Trip::findOrFail($id);
        $trip->delete();

        return response()->json([
            'message' => 'trip deleted successfully.',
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

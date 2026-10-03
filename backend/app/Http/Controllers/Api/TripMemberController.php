<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Trip;
use App\Models\TripMember;
use Illuminate\Http\Request;

class TripMemberController extends Controller
{

    public function store(Request $request)
    {
        $validated = $request->validate([
            'trip_id' => 'required|exists:trips,id',
            'user_id' => 'required|exists:users,id',
            'role' => 'required|in:owner,editor,viewer',
            'status' => 'required|in:pending,accepted,rejected'
        ]);
        $member = TripMember::create($validated);
        return response()->json([
            'message' => 'Trip member created successfully.',
            'data' => $member
        ], 201);
    }

     public function show(Trip $trip)
    {
        $members = TripMember::with('ownerUser')->where('trip_id', $trip->id)->get();
        return response()->json($members);
    }

    public function update(Request $request, string $id)
    {
        $member = TripMember::findOrFail($id);
        $validated = $request->validate([
            'trip_id' => 'required|exists:trips,id',
            'user_id' => 'required|exists:users,id',
            'role' => 'required|in:owner,editor,viewer',
            'status' => 'required|in:pending,accepted,rejected'
        ]);
        $member->update($validated);
        return response()->json([
            'message' => 'Trip member updated successfully.',
            'data' => $member
        ]);
    }

    public function destroy(string $id)
    {
        $member = TripMember::findOrFail($id);
        $member->delete();
        return response()->json([
            'message' => 'Trip member deleted successfully.'
        ]);
    }
    public function joinedTrips(string $id)
    {
        $hostedIds = Trip::where('owner_id', $id)->pluck('id');

        $tripIds = TripMember::where('user_id', $id)
            ->whereNotIn('trip_id', $hostedIds)
            ->pluck('trip_id');

        $trips = Trip::with('owner')->whereIn('id', $tripIds)
            ->select('id', 'title', 'destination', 'crew', 'visibility', 'stat', 'cover', 'day_number', 'start_date', 'end_date', 'owner_id')
            ->get();

        return response()->json($trips);
    }
}

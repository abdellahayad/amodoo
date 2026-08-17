<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Trip;
use App\Models\TripMember;
use Illuminate\Http\Request;

class TripMemberController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Trip $trip)
    {
        $members = TripMember::where('trip_id', $trip->id)->get();
        return response()->json($members);
    }

    /**
     * Store a newly created resource in storage.
     */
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

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $member = TripMember::findOrFail($id);
        $member->delete();
        return response()->json([
            'message' => 'Itinerary Item deleted successfully.'
        ]);
    }
}

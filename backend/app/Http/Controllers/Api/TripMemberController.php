<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Trip;
use App\Models\TripMember;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class TripMemberController extends Controller
{
    public function index(Trip $trip)
    {
        Gate::authorize('view', $trip);

        $members = TripMember::with('ownerUser:id,name,avatar')
            ->where('trip_id', $trip->id)
            ->get();

        return response()->json($members);
    }

    public function store(Request $request, Trip $trip)
    {
        Gate::authorize('invite', $trip);

        $validated = $request->validate([
            'user_id' => 'required_without:email|nullable|integer|exists:users,id',
            'email' => 'required_without:user_id|nullable|email|exists:users,email',
            'role' => 'required|in:moderator,member',
            'status' => 'sometimes|in:pending,accepted',
        ]);

        $userId = $validated['user_id']
            ?? User::where('email', $validated['email'])->value('id');

        if ((int) $userId === $trip->owner_id) {
            return response()->json(['message' => 'The trip owner is already a member.'], 409);
        }

        $member = $trip->members()->firstOrCreate(
            ['user_id' => $userId],
            ['role' => $validated['role'], 'status' => $validated['status'] ?? 'accepted'],
        );

        if (! $member->wasRecentlyCreated) {
            return response()->json(['message' => 'This user is already a member.'], 409);
        }

        return response()->json([
            'message' => 'Trip member added successfully.',
            'data' => $member->load('ownerUser:id,name,avatar'),
        ], 201);
    }

    public function update(Request $request, Trip $trip, TripMember $member)
    {
        Gate::authorize('manageMembers', $trip);
        abort_unless($member->trip_id === $trip->id, 404);

        if ($member->role === 'owner') {
            return response()->json(['message' => 'The owner role cannot be changed.'], 422);
        }

        $validated = $request->validate([
            'role' => 'sometimes|in:moderator,member',
            'status' => 'sometimes|in:pending,accepted,rejected',
        ]);

        $member->update($validated);

        return response()->json([
            'message' => 'Trip member updated successfully.',
            'data' => $member->load('ownerUser:id,name,avatar'),
        ]);
    }

    public function destroy(Request $request, Trip $trip, TripMember $member)
    {
        abort_unless($member->trip_id === $trip->id, 404);

        $user = $request->user();
        $isOwner = $user->id === $trip->owner_id;
        $isSelf = $user->id === $member->user_id;

        abort_unless($isOwner || $isSelf, 403);

        if ($member->role === 'owner') {
            return response()->json(['message' => 'The owner must transfer ownership before leaving.'], 422);
        }

        $member->delete();

        return response()->json(['message' => 'Trip member removed successfully.']);
    }

    public function joinedTrips(Request $request)
    {
        $userId = $request->user()->id;
        $hostedIds = Trip::where('owner_id', $userId)->pluck('id');

        $tripIds = TripMember::where('user_id', $userId)
            ->whereNotIn('trip_id', $hostedIds)
            ->pluck('trip_id');

        $trips = Trip::with('owner')->whereIn('id', $tripIds)
            ->select('id', 'title', 'destination', 'crew', 'visibility', 'stat', 'cover', 'day_number', 'start_date', 'end_date', 'owner_id')
            ->get();

        return response()->json($trips);
    }
}

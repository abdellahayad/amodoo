<?php

namespace App\Http\Controllers\Workspace;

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

        $data = $request->validate([
            'user_id' => 'required_without:email|nullable|integer|exists:users,id',
            'email' => 'required_without:user_id|nullable|email|exists:users,email',
            'role' => 'required|in:moderator,member',
            'status' => 'sometimes|in:pending,accepted',
        ]);

        $userId = $data['user_id'] ?? User::where('email', $data['email'])->value('id');

        if ((int) $userId === (int) $trip->owner_id) {
            return response()->json(['message' => 'The trip owner is already a member.'], 409);
        }

        $status = $data['status'] ?? 'accepted';

        if ($status === 'accepted' && $trip->isFull()) {
            return response()->json(['message' => 'This trip is full.'], 409);
        }

        $member = $trip->members()->firstOrCreate(
            ['user_id' => $userId],
            ['role' => $data['role'], 'status' => $status]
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

        $data = $request->validate([
            'role' => 'sometimes|in:moderator,member',
            'status' => 'sometimes|in:pending,accepted,rejected',
        ]);

        if (($data['status'] ?? null) === 'accepted'
            && $member->status !== 'accepted'
            && $trip->isFull()) {
            return response()->json(['message' => 'This trip is full.'], 409);
        }

        $member->update($data);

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


        $member->delete();

        return response()->json(['message' => 'Trip member removed successfully.']);
    }

    public function joinedTrips(Request $request)
    {
        $userId = $request->user()->id;

        // $trips = Trip::with('owner')
        //     ->where('owner_id', '!=', $userId)
        //     ->whereHas('members', fn ($query) => $query->where('user_id', $userId))
        //     ->select('id', 'title', 'destination', 'crew', 'visibility', 'stat', 'cover', 'day_number', 'start_date', 'end_date', 'owner_id')
        //     ->get();

        $trips = TripMember::join("trips", "trip_members.trip_id", "=", "trips.id")
        ->select('trips.id as id', 'trips.title as title', 'trips.destination as destination', 'trips.crew as crew', 'trips.visibility as visibility', 'trips.stat as stat', 'trips.cover as cover', 'trips.day_number as day_number', 'trips.start_date as start_date', 'trips.end_date as end_date', 'trips.owner_id as owner_id')
        ->where("user_id", "=", $userId)
        ->where("role", "!=", "owner")
        ->where("status", "!=", "pending")
        ->get();

        return response()->json($trips);
    }
}
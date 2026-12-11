<?php

namespace App\Http\Controllers\Admin;

use App\Models\Trip;
use App\Models\TripMember;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;

class AdminTripController extends Controller
{
    public function index(Request $request)
    {
        Gate::authorize('viewAny', Trip::class);

        $validated = $request->validate([
            'search' => ['sometimes', 'string', 'max:100'],
            'status' => ['sometimes', Rule::in(['all', 'planning', 'confirmed', 'past'])],
            'visibility' => ['sometimes', Rule::in(['public', 'private'])],
        ]);

        $query = Trip::with('owner:id,name,email')
            ->withCount([
                'members as accepted_members_count' => function ($query) {
                    $query->where('status', 'accepted');
                },
                'members as pending_members_count' => function ($query) {
                    $query->where('status', 'pending');
                },
            ]);

        if (!empty($validated['search'])) {
            $search = $validated['search'];

            $query->where(function ($query) use ($search) {
                $query->where('title', 'like', "%{$search}%")
                    ->orWhere('destination', 'like', "%{$search}%")
                    ->orWhereHas('owner', function ($ownerQuery) use ($search) {
                        $ownerQuery->where('name', 'like', "%{$search}%")
                            ->orWhere('email', 'like', "%{$search}%");
                    });
            });
        }

        if (!empty($validated['status']) && $validated['status'] !== 'all') {
            $query->where('stat', $validated['status']);
        }

        if (!empty($validated['visibility'])) {
            $query->where('visibility', $validated['visibility']);
        }

        $trips = $query->latest()->get();

        return response()->json([
            'data' => $trips,
            'total' => $trips->count(),
        ]);
    }

    public function members(Trip $trip)
    {
        Gate::authorize('moderate', $trip);

        $members = TripMember::with('ownerUser:id,name,email')
            ->where('trip_id', $trip->id)
            ->where('status', 'accepted')
            ->get();

        return response()->json([
            'data' => $members,
        ]);
    }
    public function removeMember(Trip $trip, TripMember $membership)
    {
        Gate::authorize('moderate', $trip);

        if ($membership->trip_id !== $trip->id) {
            return response()->json([
                'message' => 'Membership not found for this trip.',
            ], 404);
        }
        
        if ($membership->role === 'owner' || $membership->user_id === $trip->owner_id) {
            return response()->json(['message' => 'The trip owner cannot be removed.'], 403);
        }
        $membership->delete();

        return response()->json([
            'message' => 'Member removed successfully.',
        ]);
    }

    public function destroy(Trip $trip)
    {
        Gate::authorize('adminDelete', $trip);

        $trip->delete();

        return response()->json([
            'message' => 'Trip deleted successfully.',
        ]);
    }
}
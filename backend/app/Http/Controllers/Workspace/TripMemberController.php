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

    public function joinedTrips(Request $request)
    {
        $userId = $request->user()->id;

        $trips = TripMember::join("trips", "trip_members.trip_id", "=", "trips.id")
        ->select('trips.id as id', 'trips.title as title', 'trips.destination as destination', 'trips.crew as crew', 'trips.visibility as visibility', 'trips.stat as stat', 'trips.cover as cover', 'trips.day_number as day_number', 'trips.start_date as start_date', 'trips.end_date as end_date', 'trips.owner_id as owner_id')
        ->where("user_id", "=", $userId)
        ->where("role", "!=", "owner")
        ->where("status", "!=", "pending")
        ->orderBy('start_date')
        ->get();

        return response()->json($trips);
    }
}
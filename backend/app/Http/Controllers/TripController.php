<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Trip;
// use App\Models\TripMember;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class TripController extends Controller
{
    public function index(Request $request)
    {
        $trips = $request->user()->trips()->orderBy('start_date')->get();
        return response()->json($trips);
    }

    public function show(Trip $trip)
    {
        Gate::authorize('view', $trip);
        return response()->json(['data' => $trip]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:50',
            'destination' => 'required|string|max:50',
            'crew' => 'required|integer|min:2|max:15',
            'visibility' => 'required|in:public,private',
            'stat' => 'nullable|in:all,planning,confirmed,past',
            'cover' => 'required|mimes:jpeg,png,jpg|max:2048',
            'day_number' => 'required|integer|min:1|max:15',
            'start_date' => ['required', 'date_format:Y-m-d', 'after_or_equal:today'],
            'end_date' => ['required', 'date_format:Y-m-d', 'after_or_equal:start_date'],
        ]);

        if ($request->hasFile('cover')) {
            $validated['cover'] = $request->file('cover')->store('trips', 'public');
        }

        // create trip
        $trip = $request->user()->trips()->create($validated);  // create trip

        return response()->json(['message' => 'Trip created successfully.', 'data' => $trip], 201);
    }

    // public function update(Request $request, Trip $trip)
    // {
    //     Gate::authorize('update', $trip);

    //     $validated = $request->validate([
    //         'title' => 'sometimes|string|max:50',
    //         'destination' => 'sometimes|string|max:50',
    //         'crew' => 'sometimes|integer',
    //         'visibility' => 'sometimes|in:public,private',
    //         'stat' => 'sometimes|in:all,planning,confirmed,past',
    //         'cover' => 'sometimes|mimes:jpeg,png,jpg,gif|max:2048',
    //         'day_number' => 'sometimes|integer',
    //         'start_date' => ['sometimes', 'date_format:Y-m-d', 'after_or_equal:today'],
    //         'end_date' => ['sometimes', 'date_format:Y-m-d', 'after:start_date'],
    //     ]);
        
    //     if ($request->hasFile('cover')) {
    //         $validated['cover'] = $request->file('cover')->store('photos', 'public');
    //     }

    //     $trip->update($validated);
    //     return response()->json(['message' => 'Trip updated successfully.', 'data' => $trip]);
    // }

    public function destroy(Request $request, Trip $trip)
    {
        Gate::authorize('delete', $trip);
        $trip->delete();
        return response()->json(['message' => 'Trip deleted successfully.']);
    }
    
    // public function stats(Request $request)
    // {
    //     $user = $request->user();
    //     $hostedIds = $user->trips()->pluck('id');
    //     $joined = TripMember::where('user_id', $user->id)
    //         ->whereNotIn('trip_id', $hostedIds)->count();

    //     return response()->json([
    //         'total' => $hostedIds->count() + $joined,
    //         'hosted' => $hostedIds->count(),
    //         'joined' => $joined,
    //     ]);
    // }

}
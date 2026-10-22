<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Trip;
use Illuminate\Http\Request;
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
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:100'],
        ]);

        $query = Trip::with('owner:id,name,email');

        $query->withCount([
            'members as accepted_members_count' => function ($members) {
                $members->where('status', 'accepted');
            },
            'members as pending_members_count' => function ($members) {
                $members->where('status', 'pending');
            },
        ]);

        if (!empty($validated['search'])) {
            $search = $validated['search'];

            $query->where(function ($builder) use ($search) {
                $builder->where('title', 'like', '%' . $search . '%')
                    ->orWhere('destination', 'like', '%' . $search . '%')
                    ->orWhereHas('owner', function ($ownerQuery) use ($search) {
                        $ownerQuery->where('name', 'like', '%' . $search . '%')
                            ->orWhere('email', 'like', '%' . $search . '%');
                    });
            });
        }

        // Filter by status
        if (!empty($validated['status'])) {
            $query->where('stat', $validated['status']);
        }

        // Filter by visibility
        if (!empty($validated['visibility'])) {
            $query->where('visibility', $validated['visibility']);
        }

        // Return paginated trips
        $perPage = 15;

        if (isset($validated['per_page'])) {
            $perPage = $validated['per_page'];
        }

        $trips = $query->latest()->paginate($perPage);

        return response()->json($trips);
    }

    public function show(Trip $trip)
    {
        Gate::authorize('viewAny', Trip::class);

        $trip->load([
            'owner:id,name,email',
            'members.ownerUser:id,name,email',
        ]);

        return response()->json([
            'data' => $trip,
        ]);
    }

    public function update(Request $request, Trip $trip)
    {
        Gate::authorize('moderate', $trip);

        $validated = $request->validate([
            'title' => ['sometimes', 'string', 'max:255'],
            'destination' => ['sometimes', 'string', 'max:255'],
            'crew' => ['sometimes', 'integer', 'min:2', 'max:100'],
            'visibility' => ['sometimes', Rule::in(['public', 'private'])],
            'stat' => ['sometimes', Rule::in(['all', 'planning', 'confirmed', 'past'])],
            'start_date' => ['sometimes', 'nullable', 'date'],
            'end_date' => [
                'sometimes',
                'nullable',
                'date',
                'after_or_equal:start_date',
            ],
        ]);

        $trip->update($validated);

        $trip->refresh();
        $trip->load('owner:id,name,email');

        return response()->json([
            'message' => 'Trip updated successfully.',
            'data' => $trip,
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
<?php

namespace App\Http\Controllers\Workspace;

use App\Http\Controllers\Controller;
use App\Models\ItineraryItem;
use App\Models\Trip;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class ItineraryItemController extends Controller
{
    public function index(Trip $trip)
    {
        Gate::authorize('view', $trip);

        $items = $trip->itineraryItems()
            ->orderBy('day_number')
            ->orderByRaw('start_time IS NULL')
            ->orderBy('start_time')
            ->get();

        return response()->json($items);
    }

    public function store(Request $request, Trip $trip)
    {
        Gate::authorize('update', $trip);

        $data = $request->validate([
            'day_number' => ['required', 'integer', 'min:1', 'max:' . $trip->day_number],
            'location_name' => ['required', 'string', 'max:125'],
            'detail' => ['nullable', 'string', 'max:255'],
            'start_time' => ['nullable', 'date_format:H:i'],
        ]);

        $data['detail'] = $data['detail'] ?? '';

        $item = $trip->itineraryItems()->create($data);

        return response()->json($item, 201);
    }

    public function update(Request $request, Trip $trip, ItineraryItem $item)
    {
        Gate::authorize('update', $trip);
        $this->ensureItemBelongsToTrip($item, $trip);

        $data = $request->validate([
            'day_number' => ['sometimes', 'integer', 'min:1', 'max:' . $trip->day_number],
            'location_name' => ['sometimes', 'required', 'string', 'max:255'],
            'detail' => ['sometimes', 'nullable', 'string', 'max:1000'],
            'start_time' => ['sometimes', 'nullable', 'date_format:H:i'],
        ]);

        if (array_key_exists('detail', $data)) {
            $data['detail'] = $data['detail'] ?? '';
        }

        $item->update($data);

        return response()->json($item->fresh());
    }

    public function destroy(Trip $trip, ItineraryItem $item)
    {
        Gate::authorize('update', $trip);
        $this->ensureItemBelongsToTrip($item, $trip);

        $item->delete();

        return response()->json(['message' => 'Itinerary activity deleted successfully.']);
    }

    private function ensureItemBelongsToTrip(ItineraryItem $item, Trip $trip): void
    {
        abort_unless((int) $item->trip_id === (int) $trip->id, 404);
    }
}
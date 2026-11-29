<?php

namespace App\Observers;

use App\Models\ItineraryItem;
use App\Models\Trip;
use App\Models\Notifications;
use App\Models\TripMember;

class ItineraryObserver
{
    public function created(ItineraryItem $itineraryItem): void
    {
        $trip = Trip::findOrFail($itineraryItem->trip_id);
        $members = TripMember::where('trip_id', $trip->id)->get();

        foreach ($members as $member) {
            Notifications::create([
                'sender_id' => $trip->owner_id,
                'receiver_id' => $member->user_id,
                'action' => 'created',
                'message' => 'The owners added a new itinerary of trip ' . $trip->title,
                'channel_id' => null,
                'trip_id' => $trip->id,
            ]);
        }
    }

    public function updated(ItineraryItem $itineraryItem): void
    {
        $trip = Trip::findOrFail($itineraryItem->trip_id);
        $members = TripMember::where('trip_id', $trip->id)->get();

        foreach ($members as $member) {
            Notifications::create([
                'sender_id' => $trip->owner_id,
                'receiver_id' => $member->user_id,
                'action' => 'updated',
                'message' => 'The owners update the itinerary of trip ' . $trip->title,
                'channel_id' => null,
                'trip_id' => $trip->id,
            ]);
        }
    }

    public function deleted(ItineraryItem $itineraryItem): void
    {
        $trip = Trip::findOrFail($itineraryItem->trip_id);
        $members = TripMember::where('trip_id', $trip->id)->get();

        foreach ($members as $member) {
            Notifications::create([
                'sender_id' => $trip->owner_id,
                'receiver_id' => $member->user_id,
                'action' => 'deleted',
                'message' => 'The owners delete the itinerary of trip ' . $trip->title,
                'channel_id' => null,
                'trip_id' => $trip->id,
            ]);
        }
    }

}

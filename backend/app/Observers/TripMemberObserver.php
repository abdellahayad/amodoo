<?php

namespace App\Observers;

use App\Models\TripMember;
use App\Models\Trip;
use App\Models\Notifications;

class TripMemberObserver
{
    public function created(TripMember $tripMember): void
    {
        $trip = Trip::findOrFail($tripMember->trip_id);
        if ($trip->owner_id == $tripMember->user_id)
            return ;
        Notifications::create([
            'sender_id' => $trip->owner_id,
            'receiver_id' => $tripMember->user_id,
            'action' => 'created',
            'message' => 'You are added to a trip and channel ' . $trip->title,
            'channel_id' => null,
            'trip_id' => $trip->id,
        ]);
    }

    public function updated(TripMember $tripMember): void
    {
        $trip = Trip::findOrFail($tripMember->trip_id);
        Notifications::create([
            'sender_id' => $trip->owner_id,
            'receiver_id' => $tripMember->user_id,
            'action' => 'updated',
            'message' => 'The state of the trip ' . $trip->title . ' are updated',
            'channel_id' => null,
            'trip_id' => $trip->id,
        ]);
    }

    public function deleted(TripMember $tripMember): void
    {
        $trip = Trip::findOrFail($tripMember->trip_id);
        if ($trip->owner_id == $tripMember->user_id)
            return ;
        Notifications::create([
            'sender_id' => $trip->owner_id,
            'receiver_id' => $tripMember->user_id,
            'action' => 'deleted',
            'message' => 'You are out from the Trip and channel ' . $trip->title,
            'channel_id' => null,
            'trip_id' => $trip->id,
        ]);
    }
}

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
        $msg = 'You are added to a trip and channel ' . $trip->title;
        if ($trip->owner_id == $tripMember->user_id)
            return ;
        if ($tripMember->status == "pending")
            $msg = "The owners received successfully the invitation of joining you to the trip " . $trip->title;
        Notifications::create([
            'sender_id' => $trip->owner_id,
            'receiver_id' => $tripMember->user_id,
            'action' => 'created',
            'message' => $msg,
            'channel_id' => null,
            'trip_id' => $trip->id,
        ]);
    }

    public function updated(TripMember $tripMember): void
    {
        $trip = Trip::findOrFail($tripMember->trip_id);
        $msg = 'The status of you or your role are updated in trip ' . $trip->title;
        Notifications::create([
            'sender_id' => $trip->owner_id,
            'receiver_id' => $tripMember->user_id,
            'action' => 'updated',
            'message' => $msg,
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
            'message' => 'The Owners of the Trip ' . $trip->title . ' rejected you from their trip',
            'channel_id' => null,
            'trip_id' => $trip->id,
        ]);
    }
}

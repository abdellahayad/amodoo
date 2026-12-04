<?php

namespace App\Observers;

use App\Models\Trip;
use App\Models\Notifications;
use App\Models\User;

class TripObserver
{
    public function created(Trip $trip): void
    {
        Notifications::create([
            'sender_id' => $trip->owner_id,
            'receiver_id' => $trip->owner_id,
            'action' => 'created',
            'message' => 'You are create Trip and Channel ' . $trip->title
        ]);
    }

    public function updated(Trip $trip): void
    {
        Notifications::create([
            'sender_id' => $trip->owner_id,
            'receiver_id' => $trip->owner_id,
            'action' => 'updated',
            'message' => 'The trip ' . $trip->title . ' has been updated'
        ]);
    }

    public function deleted(Trip $trip): void
    {
        Notifications::create([
            'sender_id' => $trip->owner_id,
            'receiver_id' => $trip->owner_id,
            'action' => 'deleted',
            'message' => 'The trip and channel ' . $trip->title . ' has been deleted'
        ]);
    }
}

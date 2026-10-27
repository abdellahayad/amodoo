<?php

namespace App\Observers;

use App\Models\Notifications;
use App\Models\Trip;
use App\Models\TripMember;

class TripMemberObserver
{
    /**
     * Handle the TripMember "created" event.
     */
    public function created(TripMember $tripMember): void
    {
        $trip = Trip::findOrFail($tripMember->trip_id);
        Notifications::create([
            'sender_id' => $trip->owner_id,
            'receiver_id' => $tripMember->user_id,
            'action' => 'created',
            'message' => 'Your are Added successfully to a new Trip : ' . $trip->title,
            'channel_id' => null,
            'trip_id' => $tripMember->trip_id,
        ]);
    }

    /**
     * Handle the TripMember "updated" event.
     */
    public function updated(TripMember $tripMember): void
    {
        //
    }

    /**
     * Handle the TripMember "deleted" event.
     */
    public function deleted(TripMember $tripMember): void
    {
        //
    }

    /**
     * Handle the TripMember "restored" event.
     */
    public function restored(TripMember $tripMember): void
    {
        //
    }

    /**
     * Handle the TripMember "force deleted" event.
     */
    public function forceDeleted(TripMember $tripMember): void
    {
        //
    }
}

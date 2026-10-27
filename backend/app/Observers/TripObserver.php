<?php

namespace App\Observers;

use App\Models\Notifications;
use App\Models\Trip;
use App\Models\TripMember;

class TripObserver
{
    private array $memberIds = [];
    /**
     * Handle the Trip "created" event.
     */
    public function created(Trip $trip): void
    {
        Notifications::create([
            'sender_id' => $trip->owner_id,
            'receiver_id' => $trip->owner_id,
            'action' => 'created',
            'message' => 'Your are create successfully a new Trip : ' . $trip->title,
            'channel_id' => null,
            'trip_id' => $trip->id,
        ]);
        // $members = TripMember::where('trip_id', $trip->id)->get();
        // foreach ($members as $member){
        //     Notifications::create([
        //         'sender_id' => $trip->owner_id,
        //         'receiver_id' => $member->user_id,
        //         'action' => 'created',
        //         'message' => 'Your are Added successfully to a new Trip : ' . $trip->title,
        //         'channel_id' => null,
        //         'trip_id' => $trip->id,
        //     ]);
        // }
    }

    /**
     * Handle the Trip "updated" event.
     */
    public function updated(Trip $trip): void
    {
        //
    }

    /**
     * Handle the Trip "deleted" event.
     */
    public function deleted(Trip $trip): void
    {
        // $members = TripMember::where('trip_id', $trip->id)->get();
        foreach ($this->memberIds as $member){
            Notifications::create([
                'sender_id' => $trip->owner_id,
                'receiver_id' => $member->user_id,
                'action' => 'deleted',
                'message' => 'The Trip has been deleted : ' . $trip->title,
                'channel_id' => null,
                'trip_id' => null,
            ]);
        }
        $this->memberIds = [];
    }

    public function deleting(Trip $trip): void
    {
        $members = TripMember::where('trip_id', $trip->id)->get();

        foreach ($members as $member) {
            $this->memberIds[] = $member;
        }
    }

    /**
     * Handle the Trip "restored" event.
     */
    public function restored(Trip $trip): void
    {
        //
    }

    /**
     * Handle the Trip "force deleted" event.
     */
    public function forceDeleted(Trip $trip): void
    {
        //
    }
}

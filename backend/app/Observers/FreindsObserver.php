<?php

namespace App\Observers;

use App\Models\Freinds;
use App\Models\Notifications;
use App\Models\User;

class FreindsObserver
{
    /**
     * Handle the Freinds "created" event.
     */
    public function created(Freinds $freinds): void
    {
        $userName = User::findOrFail($freinds->freind_id)->name;
        Notifications::create([
            'sender_id' => $freinds->freind_id,
            'receiver_id' => $freinds->user_id,
            'action' => 'created',
            'message' => 'You have new freind ' . $userName,
            'channel_id' => null,
            // compent by yadib until we add trip
            // 'trip_id' => null,
        ]);

        $userName = User::findOrFail($freinds->user_id)->name;
        Notifications::create([
            'sender_id' => $freinds->user_id,
            'receiver_id' => $freinds->freind_id,
            'action' => 'created',
            'message' => 'You have new freind ' . $userName,
            'channel_id' => null,
            // compent by yadib until we add trip
            // 'trip_id' => null,
        ]);
    }

    /**
     * Handle the Freinds "updated" event.
     */
    public function updated(Freinds $freinds): void
    {
        //
    }

    /**
     * Handle the Freinds "deleted" event.
     */
    public function deleted(Freinds $freinds): void
    {
        $userName = User::findOrFail($freinds->freind_id)->name;
        Notifications::create([
            'sender_id' => $freinds->freind_id,
            'receiver_id' => $freinds->user_id,
            'action' => 'deleted',
            'message' => 'The user ' . $userName . ' deleted successfully from your freind list',
            'channel_id' => null,
            // compent by yadib until we add trip
            // 'trip_id' => null,
        ]);

        $userName = User::findOrFail($freinds->user_id)->name;
        Notifications::create([
            'sender_id' => $freinds->user_id,
            'receiver_id' => $freinds->freind_id,
            'action' => 'deleted',
            'message' => 'The user ' . $userName . ' deleted successfully from your freind list',
            'channel_id' => null,
            // compent by yadib until we add trip
            // 'trip_id' => null,
        ]);
    }

    /**
     * Handle the Freinds "restored" event.
     */
    public function restored(Freinds $freinds): void
    {
        //
    }

    /**
     * Handle the Freinds "force deleted" event.
     */
    public function forceDeleted(Freinds $freinds): void
    {
        //
    }
}

<?php

namespace App\Observers;

use App\Models\Friends;
use App\Models\Notifications;
use App\Models\User;

class FriendsObserver
{
    /**
     * Handle the Friends "created" event.
     */
    public function created(Friends $friends): void
    {
        $userName = User::findOrFail($friends->friend_id)->name;
        Notifications::create([
            'sender_id' => $friends->friend_id,
            'receiver_id' => $friends->user_id,
            'action' => 'created',
            'message' => 'You have new friend ' . $userName,
            'channel_id' => null,
            // compent by yadib until we add trip
            // 'trip_id' => null,
        ]);

        $userName = User::findOrFail($friends->user_id)->name;
        Notifications::create([
            'sender_id' => $friends->user_id,
            'receiver_id' => $friends->friend_id,
            'action' => 'created',
            'message' => 'You have new friend ' . $userName,
            'channel_id' => null,
            // compent by yadib until we add trip
            // 'trip_id' => null,
        ]);
    }

    /**
     * Handle the Friends "updated" event.
     */
    public function updated(Friends $friends): void
    {
        //
    }

    /**
     * Handle the Friends "deleted" event.
     */
    public function deleted(Friends $friends): void
    {
        $userName = User::findOrFail($friends->friend_id)->name;
        Notifications::create([
            'sender_id' => $friends->friend_id,
            'receiver_id' => $friends->user_id,
            'action' => 'deleted',
            'message' => 'The user ' . $userName . ' deleted successfully from your friend list',
            'channel_id' => null,
            // compent by yadib until we add trip
            // 'trip_id' => null,
        ]);

        $userName = User::findOrFail($friends->user_id)->name;
        Notifications::create([
            'sender_id' => $friends->user_id,
            'receiver_id' => $friends->friend_id,
            'action' => 'deleted',
            'message' => 'The user ' . $userName . ' deleted successfully from your friend list',
            'channel_id' => null,
            // compent by yadib until we add trip
            // 'trip_id' => null,
        ]);
    }

    /**
     * Handle the Friends "restored" event.
     */
    public function restored(Friends $friends): void
    {
        //
    }

    /**
     * Handle the Friends "force deleted" event.
     */
    public function forceDeleted(Friends $friends): void
    {
        //
    }
}

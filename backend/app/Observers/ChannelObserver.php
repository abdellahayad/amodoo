<?php

namespace App\Observers;

use App\Models\ChannelMembers;
use App\Models\Channels;
use App\Models\Notifications;

class ChannelObserver
{
    private array $memberIds = [];
    /**
     * Handle the Channels "created" event.
     */
    public function created(Channels $channels): void
    {
        Notifications::create([
            'sender_id' => $channels->channel_admin_id,
            'receiver_id' => $channels->channel_admin_id,  // $channels->user_id,
            'action' => 'created',
            'message' => 'Your are create successfully the new Channel : ' . $channels->channel_name,
            'channel_id' => $channels->id,
            // compent by yadib until we add trip
            'trip_id' => $channels->trip_id,
        ]);
        // $members = ChannelMembers::where('channel_id', $channels->id)->get();
        // foreach ($members as $member){
        // }
    }

    /**
     * Handle the Channels "updated" event.
     */
    public function updated(Channels $channels): void
    {
        //
    }

    /**
     * Handle the Channels "deleted" event.
     */
    // public function deleted(Channels $channels): void
    // {
    //     //
    // }

    public function deleted(Channels $channels): void
    {
        // $members = ChannelMembers::where('channel_id', $channels->id)->get();

        foreach ($this->memberIds as $member) {
            Notifications::create([
                'sender_id' => $channels->channel_admin_id,
                'receiver_id' => $member->user_id,
                'action' => 'deleted',
                'message' => 'The channel has been deleted: ' . $channels->channel_name,
                'channel_id' => null,
                // compent by yadib until we add trip
                // 'trip_id' => null,
                // 'trip_id' => $channels->trip_id,
            ]);
        }
        $this->memberIds = [];
    }

    public function deleting(Channels $channels)
    {
        $members = ChannelMembers::where('channel_id', $channels->id)->get();
        foreach ($members as $member) {
            $this->memberIds[] = $member;
        }
    }
    /**
     * Handle the Channels "restored" event.
     */
    public function restored(Channels $channels): void
    {
        //
    }

    /**
     * Handle the Channels "force deleted" event.
     */
    public function forceDeleted(Channels $channels): void
    {
        //
    }
}




// may be i have a problem in case of create an notification and loop over achannel members where channel members table are not created yet
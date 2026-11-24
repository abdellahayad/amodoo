<?php

namespace App\Observers;

use App\Models\ChannelMembers;
use App\Models\Channels;
use App\Models\Notifications;

class ChannelObserver
{
    public function created(Channels $channels): void
    {
        Notifications::create([
            'sender_id' => $channels->channel_admin_id,
            'receiver_id' => $channels->channel_admin_id,
            'action' => 'created',
            'message' => 'Your are create successfully a new Channel ' . $channels->channel_name,
            'channel_id' => $channels->id,
            'trip_id' => $channels->trip_id,
        ]);
    }


    public function deleted(Channels $channels): void
    {
        Notifications::create([
            'sender_id' => $channels->channel_admin_id,
            'receiver_id' => $member->user_id,
            'action' => 'deleted',
            'message' => 'The channel ' . $channels->channel_name . ' has been deleted',
            'channel_id' => null,
            'trip_id' => null
            // compent by yadib until we add trip
            // 'trip_id' => $channels->trip_id,
        ]);
    }
}




// may be i have a problem in case of create an notification and loop over achannel members where channel members table are not created yet
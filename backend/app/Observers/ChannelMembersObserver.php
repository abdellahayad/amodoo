<?php

namespace App\Observers;

use App\Models\ChannelMembers;
use App\Models\Channels;
use App\Models\Notifications;

class ChannelMembersObserver
{
    public function created(ChannelMembers $channelMembers): void
    {
        $channel = Channels::findOrFail($channelMembers->channel_id);
        if ($channel->channel_admin_id == $channelMembers->user_id)
            return ;
        Notifications::create([
            'sender_id' => $channel->channel_admin_id,
            'receiver_id' => $channelMembers->user_id,
            'action' => 'created',
            'message' => 'Your are Added to a new Channel ' . $channel->channel_name,
            'channel_id' => $channel->id,
            'trip_id' => $channel->trip_id,
        ]);
    }

    public function deleted(ChannelMembers $channelMembers): void
    {
       $channel = Channels::findOrFail($channelMembers->channel_id);
        if ($channel->channel_admin_id == $channelMembers->user_id)
            return ;
        Notifications::create([
            'sender_id' => $channel->channel_admin_id,
            'receiver_id' => $channelMembers->user_id,
            'action' => 'created',
            'message' => 'Your are Added to a new Channel ' . $channel->channel_name,
            'channel_id' => $channel->id,
            'trip_id' => $channel->trip_id,
        ]); 
    }
}

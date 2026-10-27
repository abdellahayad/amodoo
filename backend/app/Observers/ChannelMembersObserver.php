<?php

namespace App\Observers;

use App\Models\ChannelMembers;
use App\Models\Channels;
use App\Models\Notifications;

class ChannelMembersObserver
{
    /**
     * Handle the ChannelMembers "created" event.
     */
    public function created(ChannelMembers $channelMembers): void
    {
        $channel = Channels::findOrFail($channelMembers->channel_id);
        Notifications::create([
            'sender_id' => $channel->channel_admin_id,
            'receiver_id' => $channelMembers->user_id,
            'action' => 'created',
            'message' => 'Your are Added successfully to a new Channel : ' . $channel->channel_name,
            'channel_id' => $channel->id,
            // compent by yadib until we add trip
            // 'trip_id' => $channel->trip_id,
        ]);
    }

    /**
     * Handle the ChannelMembers "updated" event.
     */
    public function updated(ChannelMembers $channelMembers): void
    {
        //
    }

    /**
     * Handle the ChannelMembers "deleted" event.
     */
    public function deleted(ChannelMembers $channelMembers): void
    {
    }

    /**
     * Handle the ChannelMembers "restored" event.
     */
    public function restored(ChannelMembers $channelMembers): void
    {
        //
    }

    /**
     * Handle the ChannelMembers "force deleted" event.
     */
    public function forceDeleted(ChannelMembers $channelMembers): void
    {
        //
    }
}

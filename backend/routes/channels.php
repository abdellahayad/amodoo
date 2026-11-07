<?php

use Illuminate\Support\Facades\Broadcast;
use App\Models\Channels;
use App\Models\ChannelMembers;

Broadcast::channel('channel.{id}', function ($user, $id) {

    try {
        return Channel::findOrFail($id)->
            channelMembers()->
            where("channel_id", auth()->id())
            ->exists();
    } catch (Exception $e) {

        return false;
    }
});

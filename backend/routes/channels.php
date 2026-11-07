<?php

use Illuminate\Support\Facades\Broadcast;
use App\Models\Channels;
use App\Models\ChannelMembers;

Broadcast::channel('channel.{id}', function ($user, $id) {

    try {
        return Channels::findOrFail($id)->
            channelMembers()->
            where("user_id", auth()->id())
            ->exists();
    } catch (Exception $e) {

        return false;
    }
});

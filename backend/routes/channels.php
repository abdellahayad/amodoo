<?php

use Illuminate\Support\Facades\Broadcast;
use App\Models\Channels;
use App\Models\Friends;
use App\Models\ChannelMembers;

Broadcast::channel('group_chat.{id}', function ($user, $id) {
    try {
        return Channels::findOrFail($id)->channelMembers()->where("user_id", auth()->id())
            ->exists();
    } catch (Exception $e) {

        return false;
    }
});

Broadcast::channel('chat.{id1}.{id2}', function ($user, $id1, $id2) {
    try {
        if ($user->id != $id1 && $user->id != $id2)
            return false;
        $query = Friends::where("user_id", "=", $id1)->where("friend_id", "=", $id2);
        if (empty($query->get()))
            return false;
        else
            return true;
    } catch (Exception $e) {

        return false;
    }
});


Broadcast::channel(
    "online",
    function ($user) {
        return ["userId" => $user->id];
    }
);

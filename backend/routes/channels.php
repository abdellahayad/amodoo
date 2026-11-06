<?php

use Illuminate\Support\Facades\Broadcast;

Broadcast::channel('channel.{id}', function ($user, $id) {
    return true;
});


// Broadcast::channel("chatgroup", function ($user, $id) {
//     dd("test");
//     return (int) $user->id !== (int) $id;
// });

<?php

use Illuminate\Support\Facades\Broadcast;

Broadcast::channel('App.Models.User.{id}', function ($user, $id) {
    return (int) $user->id === (int) $id;
});

// Broadcast::channel("chatgroup", function ($user, $id) {
//     dd("test");
//     return (int) $user->id !== (int) $id;
// });

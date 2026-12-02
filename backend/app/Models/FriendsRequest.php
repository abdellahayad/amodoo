<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FriendsRequest extends Model
{
    public function user() : belongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function friend() : belongsTo
    {
        return $this->belongsTo(User::class, "friend_id");
    }

}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChannelMembers extends Model
{
    protected $fillable = [
        'user_id',
        'channel_id'
    ];

    public function channel(){
        return $this->belongsTo(Channels::class, 'channel_id', 'id');
    }
}

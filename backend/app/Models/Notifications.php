<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Notifications extends Model
{
    protected $fillable = [
        'sender_id',
        'receiver_id',
        'type', // in user, channel
        'channel_id'
    ];

    public function sender_user() {
        return $this->belongsTo(User::class, 'sender_id', 'id');
    }
    public function receiver_user() {
        return $this->belongsTo(User::class, 'receiver_id', 'id');
    }
    public function channel() {
        return $this->belongsTo(User::class, 'channel_id', 'id');
    }
}

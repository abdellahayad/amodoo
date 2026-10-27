<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Notifications extends Model
{
    use HasFactory;
    protected $fillable = [
        'sender_id',
        'receiver_id',
        'action',
        'message',
        // 'type', // in user, channel
        'channel_id',
        // compent by yadib until we add trip
        // 'trip_id'
    ];

    public function sender_user()
    {
        return $this->belongsTo(User::class, 'sender_id', 'id');
    }
    public function receiver_user()
    {
        return $this->belongsTo(User::class, 'receiver_id', 'id');
    }
    public function channel()
    {
        return $this->belongsTo(User::class, 'channel_id', 'id');
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Messages extends Model
{
    protected $fillable = [
        'body', 
        'sender_id', 
        'receiver_user_id', 
        'receiver_channel_id',
        'type_of_chat'
    ];

    protected function channel(){
        return $this->belongsTo(Channels::class, 'receiver_channel_id', 'id');
    }

    protected function sender_user(){
        return $this->belongsTo(User::class, 'sender_id', 'id');
    }

    protected function receiver_user(){
        return $this->belongsTo(User::class, 'receiver_user_id', 'id');
    }
}

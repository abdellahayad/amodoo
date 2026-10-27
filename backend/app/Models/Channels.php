<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Channels extends Model
{
    protected $fillable = [
        'channel_name',
        'channel_admin_id',
        // compent by yadib until we add trip
        // 'trip_id'
    ];

    public function channelMembers()
    {
        return $this->hasMany(ChannelMembers::class, 'channel_id', 'id');
    }

    public function admin_user()
    {
        return $this->belongsTo(User::class, 'channel_admin_id', 'id');
    }

    public function messages()
    {
        return $this->hasMany(Messages::class, 'receiver_channel_id', 'id');
    }

    public function notification_request()
    {
        return $this->hasMany(Notifications::class, 'channel_id', 'id');
    }

    // compent by yadib until we add trip
    // public function trip() {
    //     return $this->belongsTo(Trip::class, 'trip_id');
    // }
}

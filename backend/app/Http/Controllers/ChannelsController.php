<?php

namespace App\Http\Controllers;

use App\Models\Channels;

class ChannelsController extends Controller
{
    public function index(){
        $current_user_id = auth()->id();
        $channels = Channels::join(
            'channel_members',
            'channels.id',
            '=',
            'channel_members.channel_id'
        )
        ->join('trips', 'channels.trip_id', '=', 'trips.id')
        ->where('channel_members.user_id', $current_user_id)
        ->select(
            'channels.id',
            'channels.channel_name',
            'channels.channel_admin_id',
            'channels.trip_id',
            'trips.cover'
        )
        ->get();
        return response()->json($channels, 200);
    }

}

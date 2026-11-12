<?php

namespace App\Http\Controllers;

use App\Models\Channel;
use App\Models\ChannelMembers;
use App\Models\Channels;
use Illuminate\Http\Request;
use Symfony\Component\HttpKernel\Event\ResponseEvent;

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

    // old one
    // public function index(){
    //     $current_user_id = auth()->id();
    //     $channels_id = ChannelMembers::where('user_id', $current_user_id)
    //     ->pluck('channel_id');
    //     $channels = Channels::whereIn('id', $channels_id)->get();
    //     return response()->json($channels, 200);
    // }

    public function store(Request $request){
        $current_user_id = auth()->id();

        $validated = $request->validate([
            'channel_name' => 'required|string|max:255',
        ]);

        $channel = Channels::create([
            'channel_name' => $validated['channel_name'],
            'channel_admin_id' => $current_user_id,
            'trip_id' => $validated['trip_id'] // check on this
        ]);

        ChannelMembers::create([
            'user_id' => $current_user_id,
            'channel_id' => $channel->id
        ]);

        return response()->json($channel, 201);
    }

    public function destroy($id)
    {
        $channel = Channels::findOrFail($id);

        if ($channel->channel_admin_id !== auth()->id()) {
            return response()->json([
                'message' => 'Unauthorized'
            ], 403);
        }

        $channel->delete();

        return response()->json([
            'message' => 'Channel deleted successfully'
        ], 200);
    }

}

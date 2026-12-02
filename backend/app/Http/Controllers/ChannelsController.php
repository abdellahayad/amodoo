<?php

namespace App\Http\Controllers;

use App\Models\Channel;
use App\Models\ChannelMembers;
use App\Models\Channels;
use App\Models\Trip;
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

    // may be i need to delete this store function
    public function store(Request $request){
        $current_user_id = auth()->id();

        $validated = $request->validate([
            'channel_name' => 'required|string|max:255',
            'trip_id' => 'required|exists:trips,id|unique:channels,trip_id',
        ]);

        $trip = Trip::findOrFail($validated['trip_id']);
        if ($trip->owner_id !== $current_user_id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $channel = Channels::create([
            'channel_name' => $validated['channel_name'],
            'channel_admin_id' => $current_user_id,
            'trip_id' => $validated['trip_id']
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

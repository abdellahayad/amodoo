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
        // SELECT `email` FROM `users`;
        $channels_id = ChannelMembers::where('user_id', $current_user_id)
        ->pluck('channel_id');
        // SELECT * FROM users WHERE id IN (1, 2, 3)
        $channels = Channels::whereIn('id', $channels_id)->get();
        return response()->json($channels, 200);
    }

    public function store(Request $request){
        $current_user_id = auth()->id();

        $validated = $request->validate([
            'channel_name' => 'required|string|max:255',
        ]);

        $channel = Channels::create([
            'channel_name' => $validated['channel_name'],
            'channel_admin_id' => $current_user_id,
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

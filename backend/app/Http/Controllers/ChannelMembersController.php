<?php

namespace App\Http\Controllers;

use App\Models\ChannelMembers;
use App\Models\Channels;
use Illuminate\Http\Request;

class ChannelMembersController extends Controller
{
    public function index($channel_id)
    {
        $current_user_id = auth()->id();
        Channels::findOrFail($channel_id);
        $isMembers = ChannelMembers::where('user_id', $current_user_id)
            ->where('channel_id', $channel_id)->exists();
        if (!$isMembers){
            return response()->json([
                'message' => 'You are not in this channel'
            ], 403);
        }
        $members = ChannelMembers::where('channel_id', $channel_id)->get();
        return response()->json($members, 200);
    }

    public function store(Request $request){
        $current_user_id = auth()->id();
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
            'channel_id' => 'required|exists:channels,id'
        ]);
        $isAdmin = Channels::where('channel_admin_id', $current_user_id)
        ->where('id', $validated['channel_id'])->exists();

        if (!$isAdmin){
           return response()->json([
                'message' => 'You are not Admin'
            ], 403); 
        }

        $isMember = ChannelMembers::where('user_id', $validated['user_id'])
        ->where('channel_id', $validated['channel_id'])
        ->exists();

        if ($isMember) {
            return response()->json([
                'message' => 'You are already in this channel'
            ], 409);
        }

        $store = ChannelMembers::create($validated);
        return response()->json($store, 201);
    }

    public function destroy($id){
        $current_user_id = auth()->id();
        $member = ChannelMembers::findOrFail($id);
        $channel = Channels::findOrFail($member->__get('channel_id'));
        if ($channel->__get('channel_admin_id') !== $current_user_id){
           return response()->json([
                'message' => 'You are not Admin'
            ], 403);  
        }

        $member->delete();
        return response()->json([
            'message' => 'Member deleted successfully'
        ], 200);
    }
}

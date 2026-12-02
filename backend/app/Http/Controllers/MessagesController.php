<?php

namespace App\Http\Controllers;

use App\Events\broadcastMessage;
use App\Models\ChannelMembers;
use App\Models\Channels;
use App\Models\Messages;
use App\Models\User;
use Illuminate\Http\Request;
use App\Events\joinTrip;
use App\Models\Friends;

class MessagesController extends Controller
{
    public function index($type, $id){
        $current_user_id = auth()->id();
        if ($type == 'channel'){
            $channelFound = Channels::where('id', $id)->exists();
            if (!$channelFound){
                return response()->json([
                    'message' => 'Resource not found'
                ], 404);
            }
            $isMember = ChannelMembers::where('channel_id', $id)
            ->where('user_id', $current_user_id)->exists();
            if (!$isMember){
                return response()->json([
                    'message' => 'Resource not found'
                ], 404);
            }
            $message = Messages::where('type_of_chat', 'channel')
            ->where('receiver_channel_id', $id)
            ->join('users', 'messages.sender_id', "=", 'users.id')
            ->select(
                'messages.*',
                'users.name',
                'users.username',
                'users.email',
                'users.avatar',
            )
            ->get();
            return response()->json($message);
        }
        else if ($type == 'user') {
            $isFound = User::where('id', $id)->exists();
            if (!$isFound) {
                return response()->json([
                    'message' => 'Resource not found'
                ], 404);
            }
            $message = Messages::where('type_of_chat', 'user')
            ->where(function ($query) use ($current_user_id, $id){
                $query->where('sender_id', $current_user_id)->where('receiver_user_id', $id)
                ->orWhere('sender_id', $id)->where('receiver_user_id', $current_user_id);
            })
            ->join('users', 'messages.sender_id', "=", 'users.id')
            ->select(
                'messages.*',
                'users.name',
                'users.username',
                'users.email',
                'users.avatar',
            )
            ->orderBy('messages.id')
            ->get();
            return response()->json($message);
        }
        return response()->json([
            'message' => 'Resource not found'
        ], 404);
    }

    public function store(Request $request){

        $current_user_id = auth()->id();
        $validated = $request->validate([
            'body' => 'required|string|max:250',
            'type_of_chat' => 'required|in:user,channel',

            'receiver_user_id' => [
                'nullable',
                'required_if:type_of_chat,user',
                'prohibited_if:type_of_chat,channel',
                'exists:users,id',
            ],

            'receiver_channel_id' => [
                'nullable',
                'required_if:type_of_chat,channel',
                'prohibited_if:type_of_chat,user',
                'exists:channels,id',
            ],
        ]);
        $validated['sender_id'] = $current_user_id;
        if ($validated['type_of_chat'] === 'channel'){
            $target = $validated['receiver_channel_id'];
            $isMember = ChannelMembers::where('channel_id', $target)
                ->where('user_id', $current_user_id)
                ->exists();
            if (!$isMember){
                return response()->json([
                    'message' => 'Resource not found'
                ], 404);
            }
        }
        else {
            if ($validated['receiver_user_id'] === $current_user_id){
               return response()->json([
                    'message' => 'Resource not found'
                ], 404); 
            }

            $isFreind = Friends::where('user_id', $current_user_id)
                ->where('friend_id', $validated['receiver_user_id'])
                ->exists();

            if (!$isFreind) {
                return response()->json([
                    'message' => 'Not listed as a Friend of you'
                ], 403);
            }
        }

        // $user = User::findOrFail($current_user_id)->get();
        $user = User::findOrFail($current_user_id);
        $message = Messages::create($validated);
        event(new broadcastMessage($validated, $message->id, $user->avatar, $user->username, $user->id));
        return response()->json($message, 201);
    }
}

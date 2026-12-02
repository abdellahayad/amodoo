<?php

namespace App\Http\Controllers;

use App\Models\Friends;
use Illuminate\Http\Request;
use App\Events\test;
use App\Models\FriendsRequest;


class friendsController extends Controller
{
    public function index(){
        $current_user_id = auth()->id();
        $friends = Friends::where('friends.user_id', $current_user_id)
            ->join('users', 'friends.friend_id', '=', 'users.id')
            ->select(
                'friends.id',
                'friends.user_id',
                'friends.friend_id',
                'users.name as friend_name',
                'users.avatar as friend_avatar'
            ) ->get();
        return response()->json($friends, 200);
    }


    public function store(Request $request)
    {
        $current_user_id = auth()->id();
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
            'friend_id' => 'required|exists:users,id'
        ]);

        if ($validated['friend_id'] == $validated['user_id'] || ($validated['friend_id'] != $current_user_id && $validated['user_id'] != $current_user_id)) {
            return response()->json([
                'message' => 'Error detected when you try adding a friend'
            ], 400);
        }

        $isFriend = Friends::where('user_id', $validated['user_id'])
            ->where('friend_id', $validated['friend_id'])
            ->exists();

        if ($isFriend) {
            return response()->json([
                'message' => 'This user is already friend of you'
            ], 409);
        }

        $otherId = $validated['user_id'] == $current_user_id ? $validated['friend_id'] : $validated['user_id'];

        $hasRequest = FriendsRequest::where('user_id', $otherId)
            ->where('friend_id', $current_user_id)
            ->exists();

        if (!$hasRequest) {
            return response()->json([
                'message' => 'No pending friend request from this user'
            ], 403);
        }

       

        $friends = Friends::create($validated);
        return response()->json($friends, 201);
    }

    public function destroy($id)
    {
        $current_user_id = auth()->id();

        $isfriend = Friends::where('user_id', $current_user_id)
            ->where('friend_id', $id)->exists();
        $nextFriend = Friends::where('friend_id', $current_user_id)
            ->where('user_id', $id)->exists();
        if (!$isfriend && !$nextFriend) {
            return response()->json([
                'message' => 'the target friend are not exited'
            ], 409);
        }
        $friend = Friends::where('user_id', $current_user_id)
            ->where('friend_id', $id)->first();
        $friend->delete();

        $secondFrind = Friends::where('friend_id', $current_user_id)
            ->where('user_id', $id)->first();
        $secondFrind->delete();

        return response()->json([
            'message' => 'Friend deleted successfully'
        ], 200);
    }
}

// first : return one eloquent model | but get : return and array of eloquent model 

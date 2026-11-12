<?php

namespace App\Http\Controllers;

use App\Models\Friends;
use Illuminate\Http\Request;

class friendsController extends Controller
{
    public function index(){
        $current_user_id = auth()->id();
        $friends1 = Friends::where('friends.user_id', $current_user_id)
            ->join('users', 'friends.friend_id', '=', 'users.id')
            ->select(
                'friends.id',
                'friends.user_id',
                'friends.friend_id',
                'users.name as friend_name',
                'users.avatar as friend_avatar'
            );

        $friends2 = Friends::where('friends.friend_id', $current_user_id)
            ->join('users', 'friends.user_id', '=', 'users.id')
            ->select(
                'friends.id',
                'friends.user_id',
                'friends.friend_id',
                'users.name as friend_name',
                'users.avatar as friend_avatar'
            );
        $friends = $friends1->union($friends2)->get();
        return response()->json($friends, 200);
    }

    public function store(Request $request){
        $current_user_id = auth()->id();
        $validated = $request->validate([
            'friend_id' => 'required|exists:users,id'
        ]);

        if ($validated['friend_id'] == $current_user_id) {
            return response()->json([
                'message' => 'You cannot add yourself as a friend'
            ], 400);
        }

        $isFriend = Friends::where('user_id', $current_user_id)
            ->where('friend_id', $validated['friend_id'])
            ->exists();

        if ($isFriend) {
            return response()->json([
                'message' => 'This user is already your friend'
            ], 409);
        }

        $validated['user_id'] = $current_user_id;

        $friends = Friends::create($validated);
        return response()->json($friends, 201);
    }

    public function destroy($id){
        $current_user_id = auth()->id();
        $isfriend = Friends::where('user_id', $current_user_id)
        ->where('friend_id', $id)->exists();
        if (!$isfriend){
            return response()->json([
                'message' => 'this user are not your friend'
            ], 409);
        }
        $friend = Friends::where('user_id', $current_user_id)
        ->where('friend_id', $id);

        $friend->delete();

        return response()->json([
            'message' => 'Friend deleted successfully'
        ], 200);
    }
}

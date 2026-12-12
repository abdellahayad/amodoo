<?php

namespace App\Http\Controllers;

use App\Models\Friends;
use Illuminate\Http\Request;
use App\Events\test;
use App\Models\FriendsRequest;
use Illuminate\Support\Facades\DB;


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
            'friend_id' => 'required|integer|exists:users,id',
        ]);
        $other = (int) $validated['friend_id'];

        if ($other === $current_user_id) {
            return response()->json([
                'message' => 'Error detected when you try adding a friend'
            ], 400);
        }

        $hasRequest = FriendsRequest::where('user_id', $other)
            ->where('friend_id', $current_user_id)
            ->exists();

        $myRow    = Friends::where('user_id', $current_user_id)->where('friend_id', $other)->exists();
        $theirRow = Friends::where('user_id', $other)->where('friend_id', $current_user_id)->exists();

        if ($myRow && $theirRow) {
            return response()->json([
                'message' => 'This user is already friend of you'
            ], 409);
        }
        if (!$hasRequest && !$myRow && !$theirRow) {
            return response()->json([
                'message' => 'No pending friend request from this user'
            ], 403);
        }

        $friends = DB::transaction(function () use ($current_user_id, $other) {
            $mine = Friends::firstOrCreate(['user_id' => $current_user_id, 'friend_id' => $other]);
            Friends::firstOrCreate(['user_id' => $other, 'friend_id' => $current_user_id]);
            FriendsRequest::where('user_id', $other)->where('friend_id', $current_user_id)->delete();
            FriendsRequest::where('user_id', $current_user_id)->where('friend_id', $other)->delete();
            return $mine;
        });

        return response()->json($friends, 201);
    }

    public function destroy($id)
    {
        $current_user_id = auth()->id();

        $rows = Friends::where(function ($q) use ($current_user_id, $id) {
                $q->where('user_id', $current_user_id)->where('friend_id', $id);
            })
            ->orWhere(function ($q) use ($current_user_id, $id) {
                $q->where('user_id', $id)->where('friend_id', $current_user_id);
            })
            ->get();

        if ($rows->isEmpty()) {
            return response()->json([
                'message' => 'the target friend are not exited'
            ], 409);
        }

        DB::transaction(function () use ($rows) {
            $rows->each->delete();
        });

        return response()->json([
            'message' => 'Friend deleted successfully'
        ], 200);
    }
}
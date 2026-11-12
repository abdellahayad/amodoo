<?php

namespace App\Http\Controllers;

use App\Models\FriendsRequest;
use App\Models\Friends;
use App\Models\User;
use Illuminate\Http\Request;

class FriendsRequestController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(FriendsRequest::where("friend_id", "=", auth()->id())
            ->select("users.name as friend_name", "users.avatar as avatar", "user_id as friend_id")
            ->join("users", "user_id", "=", "users.id")->get());
    }
    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'username' => ['required', 'string', 'max:255'],
        ]);

        $frientToAdd = User::where("username", $validated["username"])->first();

        if (!$frientToAdd)
            return response()->json(['success' => false, 'message' => 'User not found'], 404);

        if ($frientToAdd->id === auth()->id())
            return response()->json(['success' => false, 'message' => 'you cant send request to yourself'], 409);
        else if (
            Friends::where("user_id", auth()->id())
                ->Where("friend_id", $frientToAdd->id)
                ->orWhere("user_id", $frientToAdd->id)
                ->Where("friend_id", auth()->id())
                ->exists()
        ) {
            return response()->json(['success' => false, 'message' => 'already a friend'], 409);
        } else if (FriendsRequest::where("user_id", auth()->id())->where("friend_id", $frientToAdd->id)->exists())
            return response()->json(['success' => false, 'message' => 'already request sent'], 409);

        $friendReq = new FriendsRequest();
        $friendReq->friend_id = $frientToAdd->id;
        $friendReq->user_id = auth()->id();

        $friendReq->save();
        return (response()->json(['success' => true, 'message' => 'request send by success'], 201));
    }

    /**
     * Remove the specified resource from storage.
     */

    public function destroy(int $friend_id)
    {
        FriendsRequest::where("friend_id", "=", auth()->id())
            ->where("user_id", "=", $friend_id)->delete();
        return $this->index();
    }
}

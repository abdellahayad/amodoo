<?php

namespace App\Http\Controllers;

use App\Models\FriendsRequest;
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
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(FriendsRequest $friendsRequest)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, FriendsRequest $friendsRequest)
    {
        //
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

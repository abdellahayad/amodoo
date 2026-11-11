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
        return response()->json(FriendsRequest::where("user_id", "=", auth()->id())
            ->select("users.name as friend_name", "users.avatar", "avatar")
            ->join("users", "users.id", "friend_id")->get());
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
    public function destroy(FriendsRequest $friendsRequest)
    {
        //
    }
}

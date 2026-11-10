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
        return response()->json(FriendsRequest::all(), 200);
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

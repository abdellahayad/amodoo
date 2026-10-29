<?php

namespace App\Http\Controllers\InvitationSystem;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Http\Controllers\InvitationSystem\InvitationController;
use Exception;

class TripInvitaion extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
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
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $index = 0;
        if (filter_var($id, FILTER_VALIDATE_INT))
            $index = (int)$id;
        else
            return response()->json(["message" => "invalid degit", "success" => false], 400);

        $InviteCnt = new InvitationController();
        return response()->json(["message" => "ok", "success" => true, $InviteCnt->getTripMembers($index) ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}

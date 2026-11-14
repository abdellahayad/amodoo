<?php

namespace App\Http\Controllers\InvitationSystem;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Http\Controllers\InvitationSystem\InvitationController;
use Illuminate\Support\Facades\Validator;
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
        $data = $request->all();
        $allowedOpperation = "add,join";
        $rules = [
            'UserInvite' => ['required', 'array', "max:4"],
            'UserInvite.opperation' => ['required', 'string', "in:$allowedOpperation"],
            'UserInvite.email' => ['required_without:UserInvite.userId', 'email', 'max:255'],
            'UserInvite.userId' => ['required_without:UserInvite.email', 'numeric', 'min:0'],
            'UserInvite.tripId' => ['required', 'numeric', 'min:0'],
            'UserInvite.role' => ['required', 'string', "in:member,moderator"],
        ];
        Validator::make($data, $rules)->validate();
        $UserInvite = $data["UserInvite"];
        $InviteCnt = new InvitationController($UserInvite);
        $op = $UserInvite["opperation"];
        $respond = null;
        if ($op === "join") {
            $respond = $InviteCnt->userJoinProcess($UserInvite);
        } else if ($op === "add") {
            $respond = $InviteCnt->adminAdd($UserInvite);
        }

        return response()->json($respond, $respond["status"]);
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
    public function update(Request $request)
    {
        $data = $request->all();
        $allowedOpperation = "accept,editRole";
        $rules = [
            'UserInvite' => ['required', 'array', "max:4"],
            'UserInvite.opperation' => ['required', 'string', "in:$allowedOpperation"],
            'UserInvite.email' => ['required_without:UserInvite.userId', 'email', 'max:255'],
            'UserInvite.userId' => ['required_without:UserInvite.email', 'numeric', 'min:0'],
            'UserInvite.tripId' => ['required', 'numeric', 'min:0'],
            'UserInvite.role' => ['required', 'string', "in:member,moderator"],
        ];
        Validator::make($data, $rules)->validate();
        $UserInvite = $data["UserInvite"];
        $InviteCnt = new InvitationController($UserInvite);
        $op = $UserInvite["opperation"];
        $respond = null;
        if ($op === "accept") {
            $respond = $InviteCnt->adminAccept($UserInvite);
        } 
        // edit role
        // else {
        // }
        return response()->json($respond, $respond["status"]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}

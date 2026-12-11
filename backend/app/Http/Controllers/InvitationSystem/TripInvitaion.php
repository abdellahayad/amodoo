<?php

namespace App\Http\Controllers\InvitationSystem;

use App\Models\Trip;
use App\Models\TripMember;
use App\Models\ChannelMembers;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Http\Controllers\InvitationSystem\InvitationController;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Exception;

class TripInvitaion extends Controller
{

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $allowedOpperation = "add,join";
        $data = $request->validate([
            'UserInvite' => ['required', 'array', "max:4"],
            'UserInvite.opperation' => ['required', 'string', "in:$allowedOpperation"],
            'UserInvite.email' => ['required_without:UserInvite.userId', 'email', 'max:255'],
            'UserInvite.userId' => ['required_without:UserInvite.email', 'numeric', 'min:0'],
            'UserInvite.tripId' => ['required', 'numeric', 'min:0'],
            'UserInvite.role' => ['required', 'string', "in:member,moderator"],
        ]);

        $UserInvite = $data["UserInvite"];
        $op = $UserInvite["opperation"];

        $respond = DB::transaction(function () use (&$UserInvite, $op) {
            Trip::whereKey($UserInvite["tripId"])->lockForUpdate()->first();

            $InviteCnt = new InvitationController($UserInvite);
            $respond = null;
            if ($InviteCnt->isFull) {
                $respond = $InviteCnt->fillRespondArray(409, "trip is full");
            } else if ($op === "join") {
                if ($UserInvite["role"] === "moderator")
                    $respond = $InviteCnt->fillRespondArray(401, "you can't join as a moderator");
                else
                    $respond = $InviteCnt->userJoinProcess($UserInvite);
            } else if ($op === "add") {
                $respond = $InviteCnt->adminAdd($UserInvite);
            }

            if ($respond["status"] === 201 && $respond["tripStatus"]["userStatus"] === "accepted") {
                $channel = Trip::find($UserInvite["tripId"])->channel;
                if ($channel) {
                    ChannelMembers::create(
                        [
                            "user_id" => $UserInvite["userId"],
                            "channel_id" => $channel->id
                        ]
                    );
                }
            }
            return $respond;
        });
        return response()->json($respond, $respond["status"]);
    }


    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, int $userId)
    {
        $data = $request->all();
        $allowedOpperation = "accept,editRole";
        $rules = [
            'UserInvite' => ['required', 'array', "max:4"],
            'UserInvite.opperation' => ['required', 'string', "in:$allowedOpperation"],
            'UserInvite.email' => ['required_without:UserInvite.userId', 'email', 'max:255'],
            'UserInvite.userId' => ['required_without:UserInvite.email', 'numeric', 'min:0'],
            'UserInvite.tripId' => ['required', 'numeric', 'min:0'],
            'UserInvite.role' => ['required_if:UserInvite.opperation,editRole', 'string', "in:member,moderator"],
        ];
        Validator::make($data, $rules)->validate();
        $UserInvite = $data["UserInvite"];
        $op = $UserInvite["opperation"];

        $respond = DB::transaction(function () use (&$UserInvite, $op) {
            Trip::whereKey($UserInvite["tripId"])->lockForUpdate()->first();

            $InviteCnt = new InvitationController($UserInvite);
            $respond = null;
            if ($op === "accept") {
                if ($InviteCnt->isFull) {
                    $respond = $InviteCnt->fillRespondArray(409, "trip is full");
                } else {
                    $respond = $InviteCnt->adminAccept($UserInvite);
                    if ($respond["status"] === 200) {
                        $channelId = Trip::find($UserInvite["tripId"])->channel->id;
                        ChannelMembers::create([
                            "user_id" => $UserInvite["userId"],
                            "channel_id" => $channelId
                        ]);
                    }
                }
            } else {
                $respond = $InviteCnt->editRoleUser($UserInvite);
            }
            return $respond;
        });
        return response()->json($respond, $respond["status"]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $tripId, string $userId)
    {
        $trip = Trip::find($tripId);
        if (!$trip)
            return response()->json("trip not found", 404);
        $member = $trip->members()->where("user_id", $userId)->first();
        $me = $trip->members()->where("user_id", auth()->id())->first();

        if (!$member)
            return response()->json("user not found in trip", 404);
        else if ($member && !$me)
            return response()->json("you must be in trip to delete a user", 401);
        else if ($member->role === "owner")
            return response()->json("you can't delete owner", 401);
        else if ($me->user_id !== $member->user_id && $me->role === "member")
        {
            return response()->json("you must be an admin to deleted a user", 403);
        }

        $channel = Trip::find($tripId)->channel;
        if ($channel) {
            $channelMem = ChannelMembers::where("user_id", $userId)->where("channel_id", $channel->id)->first();
            if ($channelMem)
                $channelMem->delete();
        }
        $member->delete();
        return response()->json("user deleted by success", 200);
    }
}
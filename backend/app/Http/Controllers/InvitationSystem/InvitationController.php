<?php

namespace App\Http\Controllers\InvitationSystem;

use Illuminate\Database\Eloquent\Collection;
use App\Http\Controllers\Controller;
use App\Models\TripMember;
use App\Models\Trip;
use Exception;
use Illuminate\Http\Request;

class InvitationController extends Controller
{
    private Trip $trip;
    private Collection $members;
    private bool $isTripPrivate;
    private array $json;

    public function __construct()
    {
        $this->json = ["message" => "ok", "success" => true, "status" => 200];
    }
    private function fillRespondArray(int $status, string $message)
    {
        $this->json["message"] = $message;
        $this->json["status"] = $status;
        if ($status !== 200 || $status !== 201)
            $this->json["success"] = false;
    }
    private function fillTripMembers(int $id): int
    {
        try {
            $this->trip = Trip::findOrFail($id);
            $this->members = $this->trip->members;
            if ($this->trip->visibility === "public")
                $this->isTripPrivate = false;
            else
                $this->isTripPrivate = true;
            return 200;
        } catch (Exception $e) {
            fillRespondArray(400, "bad trip id");
            return 400;
        }
    }
    private function isUserExist(int $userId)
    {
        $temp = $this->members->firstWhere("user_id", $userId);
        dump($userId);
        dump($temp);
        dump($this->members);
        // dump($this->members);
    }
    private function pushNewMember(int $id)
    {

        $status = "pending";
        // search or ask aayad about auth->id()
        if ($this->isTripPrivate === false)
            $status = "acceptd";

        $newMember = TripMember::create([
            "trip_id" => $id,
            "user_id" => auth()->id(),
            "role" => "viewer",
            "status" => $status
        ]);
        $newMember->refresh();
        
    }
    public function joinTrip(int $id)
    {
        if ($this->fillTripMembers($id) > 201) {
            return $this->json;
        }
        $this->isUserExist(auth()->id());
        $this->pushNewMember($id);
        $this->json["members"] = $this->members;
        return $this->json;
    }
}

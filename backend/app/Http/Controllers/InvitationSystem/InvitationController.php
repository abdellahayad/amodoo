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
        $this->json = ["message" => "ok", "success" => true, "status" => $status];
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
            return 200;
        } catch (Exception $e) {
            fillRespondArray(400, "bad trip id");
            return 400;
        }
    }
    private function joinTrip(int $id)
    {
        if (fillTripMembers($id) > 201) {
            return $this->json;
        }
    }
}

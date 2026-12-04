<?php

namespace App\Http\Controllers\InvitationSystem;

use Illuminate\Database\Eloquent\Collection;
use App\Http\Controllers\Controller;
use App\Models\TripMember;
use App\Models\User;
use App\Models\Trip;
use Exception;
use Illuminate\Http\Request;

class InvitationController extends Controller
{
    private Trip $trip;
    private Collection $members;
    private bool $isTripPrivate;
    private array $json;
    private bool $superUser;
    public bool $isFull;
    private function fillTripMembers(int $id): int
    {
        try {
            $this->trip = Trip::findOrFail($id);
            $this->isFull = $this->trip->isFull();
            $this->members = $this->trip->members;
            if ($this->trip->visibility === "public")
                $this->isTripPrivate = false;
            else
                $this->isTripPrivate = true;
            return 200;
        } catch (Exception $e) {
            $this->fillRespondArray(400, "bad trip id");
            return 400;
        }
    }

    public function __construct(array &$UserInvite)
    {
        $this->isFull = false;
        $this->superUser = false;
        $this->json = ["message" => "ok", "success" => true, "status" => 200, "tripStatus" => ["userStatus" => "undefined"]];
        if ($this->userExist($UserInvite))
            $this->fillTripMembers($UserInvite["tripId"]);
    }

    public function fillRespondArray(int $status, string $message): array
    {
        $this->json["message"] = $message;
        $this->json["status"] = $status;
        if ($status !== 200 || $status !== 201)
            $this->json["success"] = false;
        return $this->json;
    }

    private function userExist(array &$UserInvite)
    {
        $user = NULL;
        if (empty($UserInvite["userId"])) {
            $user = User::firstWhere("email", $UserInvite["email"]);
        } else
            $user = User::firstWhere("id", $UserInvite["userId"]);

        if ($user === NULL) {
            $this->fillRespondArray(400, "bad request, user not found");
            return false;
        } else {
            $UserInvite["userId"] = $user->id;

        }

        return true;
    }
    private function isUserExistInTrip(array &$UserInvite): bool
    {
        $userId = $UserInvite["userId"];
        $temp = $this->members->firstWhere("user_id", $userId);
        if ($temp !== NULL)
            $this->json["tripStatus"]["userStatus"] = $temp->status;
        return ($temp !== NULL);
    }
    private function isUserAdmin(int $userId): bool
    {
        $member = $this->members->firstWhere("user_id", $userId);
        if (!$member) {
            $this->fillRespondArray(400, "you are not in the trip");
            return false;
        }
        if ($member->role === "owner") {
            $this->superUser = true;
            return true;
        } else if ($member->role === "moderator" && $member->status === "accepted")
            return true;
        $this->fillRespondArray(401, "can't add user or edit role you must be an admin");
        return false;
    }
    private function pushNewMember(array $UserInvite, string $status)
    {
        $newMember = TripMember::create([
            "trip_id" => $UserInvite["tripId"],
            "user_id" => $UserInvite["userId"],
            "role" => $UserInvite["role"],
            "status" => $status
        ]);
    }
    private function userJoin(array $UserInvite, bool $adminReq = false): void
    {
        $status = "accepted";

        if ($this->isTripPrivate === true && $adminReq == false)
            $status = "pending";

        $this->pushNewMember($UserInvite, $status);
        $this->json["status"] = 201;
        $this->json["tripStatus"]["userStatus"] = $status;
    }
    public function userJoinProcess(array &$UserInvite, bool $isAdmin = false): array
    {
        if ($this->json["success"] === true) {
            if ($this->isUserExistInTrip($UserInvite) == true)
                $this->fillRespondArray(409, "confilict user is already in trip");
            else {
                if ($isAdmin === false && $UserInvite["userId"] !== auth()->id()) {
                    $this->fillRespondArray(401, "sign in with your account to join");
                    return $this->json;
                }
                $this->userJoin($UserInvite, $isAdmin);
            }
        }
        return $this->json;
    }
    public function adminAdd(array &$UserInvite): array
    {
        if ($this->json["success"] === true && $this->isUserAdmin(auth()->id())) {
            return $this->userJoinProcess($UserInvite, true);
        } else
            return $this->json;
    }
    private function adminAcceptProcess(array &$UserInvite): bool
    {
        $userToAccept = $this->members->firstWhere("user_id", $UserInvite["userId"]);
        if (!$userToAccept) {
            $this->fillRespondArray(404, "user Not exist in trip");
            return false;
        }
        if ($userToAccept->status !== "pending") {
            $this->fillRespondArray(409, "user Already accepted or rejected");
            return false;
        }
        $userToAccept->status = "accepted";

        $userToAccept->save();
        $this->json["status"] = 200;
        $this->json["tripStatus"]["userStatus"] = "accepted";
        return true;
    }
    public function adminAccept(array &$UserInvite): array
    {
        if ($this->json["success"] === true && $this->isUserAdmin(auth()->id())) {
            $this->adminAcceptProcess($UserInvite);
        }
        return $this->json;
    }
    private function adminEditUserRole(array &$UserInvite): void
    {
        if ($this->isUserExistInTrip($UserInvite) === false) {
            $this->fillRespondArray(404, "user not exist in trip");
            return;
        }
        if (auth()->id() === $UserInvite["userId"]) {
            $this->fillRespondArray(409, "admin or owner can't edit his role");
            return;
        }

        $member = $this->members->firstWhere("user_id", $UserInvite["userId"]);
        if ($member->role === "owner") {
            $this->fillRespondArray(401, "you can't edit the Owner role");
            return;
        }
        if ($this->superUser === false) {
            $this->fillRespondArray(401, "you must be the owner of trip to edit roles member");
            return;
        }
        $member->role = $UserInvite["role"];
        $this->json["tripStatus"]["userStatus"] = $member->role;

        $member->save();
        $this->fillRespondArray(200, "edit role with success");

    }
    public function editRoleUser(array &$UserInvite): array
    {
        if ($this->json["success"] === true && $this->isUserAdmin(auth()->id())) {
            $this->adminEditUserRole($UserInvite);
        }
        return $this->json;

    }

}

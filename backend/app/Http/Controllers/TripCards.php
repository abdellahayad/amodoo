<?php

namespace App\Http\Controllers;

use App\Models\Trip;
use Illuminate\Http\Request;

class TripInfo
{
    public string $title;
    public string $userName;
    public string $cover;
    public string $avatar;
    public string $description;
    public string $visibility;
    // public bool $isLiked;
    public string $destination;
    public string $link;
    public int $owner_id;
    public int $id;
    public string $userStatus;
    public function __construct(Trip $trip)
    {

        $this->id = $trip->id;
        $this->title = $trip->title;
        // test solution
        if ($trip->cover[0] !== 'h')
            $this->cover = "/storage/" . $trip->cover;
        else
            $this->cover = $trip->cover;

        $this->visibility = $trip->visibility;
        $this->destination = $trip->destination;
        // dd($trip->owner());
        $this->owner_id = $trip->owner_id;
        $this->userName = $trip->owner->name;
        if ($trip->owner->avatar === NULL)
            $this->avatar = "/images/default-avatar.png";
        else
            $this->avatar = $trip->owner->avatar;
        $member = $trip->members->firstWhere("user_id", auth()->id());
        $this->userStatus = ($member !== NULL) ? $member->status : "unjoined"; 
        // $this->userName = $userModel->name;

        // $this->userName = $trip->; 
        // $this->avatar = $data["avatar"];
        // $this->description = $data["description"];
        // $this->link = $data["link"];
    }
};

class TripCards extends Controller
{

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

    private function getOnePageTrips($page, $total)
    {
        $start = ($page - 1) * $total + 1;
        $end = ($page * $total) + 1;
        return Trip::where("id", ">=", $start)
            ->where("id", "<", $end)->get();
    }

    public function show(Request $request, string $id)
    {
        $trips = array();
        $page = (int) $id;
        $tripModel = $this->getOnePageTrips($page, 10);
        $length = $tripModel->count();

        if ($length == 0) {
            $trips["length"] = $length;
            $trips["page"] = $request->query("oldPage");
        } else {
            $trips["page"] = $page;
            $trips["length"] = $length;
            for ($i = 0; $i < $length; $i++) {
                $trip = new TripInfo($tripModel[$i]);
                array_push($trips, $trip);
            }
        }

        return response()->json($trips);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}

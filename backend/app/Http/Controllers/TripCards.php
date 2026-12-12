<?php

namespace App\Http\Controllers;

use App\Models\Trip;
use Exception;
use Illuminate\Http\Request;

class TripInfo
{
    public string $title;
    public string $userName;
    public string $cover;
    public $avatar;
    public string $description;
    public string $visibility;

    public string $destination;
    public string $link;
    public int $owner_id;
    public int $id;
    public string $startDate;
    public string $endDate;
    public string $userStatus;

    public bool $isFull;
    public function __construct(Trip $trip)
    {
        $this->startDate = $trip->start_date;
        $this->endDate = $trip->end_date;
        $this->isFull = $trip->isFull();

        $this->id = $trip->id;
        $this->title = $trip->title;

        if ($trip->cover[0] !== 'h')
            $this->cover = "/storage/" . $trip->cover;
        else
            $this->cover = $trip->cover;

        $this->visibility = $trip->visibility;
        $this->destination = $trip->destination;

        $this->owner_id = $trip->owner_id;
        $this->userName = $trip->owner->name;

        $this->avatar = $trip->owner->avatar ?? null;
        $member = $trip->members->firstWhere("user_id", auth()->id());
        $this->userStatus = ($member !== NULL) ? $member->status : "unjoined";
    }
};

class TripCards extends Controller
{

    private function getOnePageTrips($page, $total, $sortBy, $dest = "", $search = "")
    {

        $trips = Trip::orderBy('created_at', $sortBy)->skip(($page - 1) * $total)
            ->limit($total)
            ->where("owner_id", "!=", auth()->id());

        if (!empty($search))
            $trips->where("title", "like", "%$search%" ?? "%%");

        if ($dest != "all" && $dest)
            $trips->where("destination", $dest ?? "");

        return $trips->get();
    }

    public function show(Request $request, string $id)
    {

        $trips = array();

        $page = (int) $id;

        $validated = $request->validate([
            'search' => "nullable|string|max:255",
            'dest' => 'nullable|string|min:3|max:255',
            'sortBy' => 'nullable|string|in:asc,desc',
            'total' => 'nullable|integer|in:10,20,30',
        ]);
        $totalCards = $validated["total"] ?? 10;
        $dest = $validated["dest"] ?? "all";
        $sortBy = $validated["sortBy"] ?? "desc";
        $search = $validated["search"] ?? "";
        $tripModel = $this->getOnePageTrips($page, $totalCards, $sortBy, $dest, $search);
        $length = $tripModel->count();
        if ($length == 0) {
            $trips["length"] = $length;
            $trips["page"] = $page;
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
}

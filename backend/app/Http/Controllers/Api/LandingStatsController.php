<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
// compent by yadib until we add trip
// use App\Models\Trip;
// use App\Models\TripMember;
use App\Models\User;
use Illuminate\Support\Facades\Cache;

class LandingStatsController extends Controller
{
    public function index()
    {
        return response()->json(
            Cache::remember('landing_stats', 60, function () {
                return [
                    // 'trips_created' => Trip::count(),
    
                    'travelers' => User::count(),

                    // compent by yadib until we add trip
                    // 'destinations' => Trip::query()
                    //     ->whereNotNull('destination')
                    //     ->where('destination', '!=', '')
                    //     ->distinct()
                    //     ->count('destination'),
    
                    // 'accepted_memberships' => TripMember::where(
                    //     'status',
                    //     'accepted'
                    // )->count(),
                ];
            })
        );
    }
}

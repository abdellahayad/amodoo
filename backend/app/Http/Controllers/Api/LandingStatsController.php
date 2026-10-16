<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Trip;
use App\Models\TripMember;
use App\Models\User;
use Illuminate\Support\Facades\Cache;

class LandingStatsController extends Controller
{
    public function index()
    {
        return response()->json(
            Cache::remember('landing_stats', 60, function () {
                return [
                    'trips_created' => Trip::count(),

                    'travelers' => User::count(),

                    'destinations' => Trip::query()
                        ->whereNotNull('destination')
                        ->where('destination', '!=', '')
                        ->distinct()
                        ->count('destination'),

                    'accepted_memberships' => TripMember::where(
                        'status',
                        'accepted'
                    )->count(),
                ];
            })
        );
    }
}

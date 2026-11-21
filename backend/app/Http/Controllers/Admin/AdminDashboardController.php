<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Trip;
use App\Models\TripMember;
use App\Models\User;
use Illuminate\Support\Facades\Gate;
use Spatie\Permission\Models\Role;

class AdminDashboardController extends Controller
{
    public function index()
    {
        Gate::authorize('viewAny', User::class);

        $roles = Role::orderBy('name')->get(['id', 'name']);
        $usersByRole = [];

        foreach ($roles as $role) {
            $usersByRole[] = [
                'role' => $role->name,
                'total' => User::role($role->name)->count(),
            ];
        }

        $tripsByStatus = Trip::selectRaw(
            'stat as status, COUNT(*) as total'
        )
            ->groupBy('stat')
            ->orderBy('stat')
            ->get();

        $recentUsers = User::with('roles:id,name')
            ->latest()
            ->limit(3)
            ->get(['id', 'name', 'email', 'created_at']);

        $recentTrips = Trip::with('owner:id,name,email')
            ->latest()
            ->limit(3)
            ->get([
                'id',
                'title',
                'destination',
                'stat',
                'start_date',
                'end_date',
                'owner_id',
                'created_at',
            ]);

        return response()->json([
            'users' => [
                'total' => User::count(),
                'new_this_month' => User::where(
                    'created_at',
                    '>=',
                    now()->startOfMonth()
                )->count(),
                'by_role' => $usersByRole,
            ],

            'trips' => [
                'total' => Trip::count(),
                'upcoming' => Trip::whereNotNull('start_date')
                    ->whereDate('start_date', '>=', today())
                    ->count(),
                'by_status' => $tripsByStatus,
            ],

            'memberships' => [
                'accepted' => TripMember::where(
                    'status',
                    'accepted'
                )->count(),

                'pending' => TripMember::where(
                    'status',
                    'pending'
                )->count(),
            ],

            'recent_users' => $recentUsers,
            'recent_trips' => $recentTrips,
        ]);
    }
}
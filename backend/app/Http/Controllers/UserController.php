<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreUserRequest;
use App\Http\Requests\UpdateUserRequest;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{

    public function index(Request $request)
    {
        $this->authorize('viewAny', User::class);

        $validated = $request->validate([
            'search' => 'sometimes|string|max:100',
            'role' => 'sometimes|string|max:100',
        ]);

        $query = User::with('roles');

        if (isset($validated['search']) && $validated['search'] !== '') {
            $search = $validated['search'];

            $query->where('name', 'like', '%' . $search . '%');

            $query->orWhere('email', 'like', '%' . $search . '%');
        }


        if (isset($validated['role']) && $validated['role'] !== '') {
            $role = $validated['role'];

            $query->whereHas('roles', function ($roles) use ($role) {
                $roles->where('name', $role);
            });
        }

        $users = $query->latest()->get();

        return response()->json([
            'data' => $users,
            'total' => $users->count(),
        ]);
    }

 public function index14()
    {
        $this->authorize('viewAny', User::class);

        $users = User::with('roles')->paginate(15);

        return response()->json($users);
    }
    
    public function show(User $user)
    {
        $this->authorize('view', $user);

        $user->load('roles');

        return response()->json($user);
    }

    public function store(StoreUserRequest $request)
    {
        $this->authorize('create', User::class);

        $validated = $request->validated();

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
        ]);

        $role = 'user';

        if (isset($validated['role'])) {
            $role = $validated['role'];
        }

        $user->assignRole($role);

        $user->load('roles');

        return response()->json($user, 201);
    }

    public function update(UpdateUserRequest $request, User $user)
    {
        $this->authorize('update', $user);

        $validated = $request->validated();

        if (isset($validated['name'])) {
            $user->name = $validated['name'];
        }

        if (isset($validated['email'])) {
            $user->email = $validated['email'];
        }

        if (isset($validated['password'])) {
            $user->password = Hash::make($validated['password']);
        }

        $user->save();

        if (isset($validated['role'])) {
            $this->authorize('changeRole', $user);

            $user->syncRoles([$validated['role']]);
        }

        $user->load('roles');

        return response()->json($user);
    }



    public function ban(Request $request, User $user)
    {
        $this->authorize('ban', $user);

        $validated = $request->validate([
            'duration' => [
                'required',
                'in:unban,none,1_hour,24_hours,7_days,30_days,permanent',
            ],
        ]);

        $duration = $validated['duration'];

        if (in_array($duration, ['unban', 'none'], true)) {
            $user->banned_at = null;
            $user->banned_until = null;
            $user->save();

            return response()->json([
                'message' => 'User unbanned successfully.',
                'user' => $user,
            ]);
        }

        $bannedUntil = match ($duration) {
            '1_hour' => now()->addHour(),
            '24_hours' => now()->addDay(),
            '7_days' => now()->addDays(7),
            '30_days' => now()->addDays(30),
            'permanent' => null,
        };

        $user->banned_at = now();
        $user->banned_until = $bannedUntil;
        $user->save();

        return response()->json([
            'message' => 'User banned successfully.',
            'user' => $user,
        ]);
    }

}

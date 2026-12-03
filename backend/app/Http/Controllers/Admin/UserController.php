<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;


class UserController extends Controller
{

    public function index(Request $request)
    {
        $this->authorize('viewAny', User::class);

        $validated = $request->validate([
            'search' => 'sometimes|string|max:100',
            'role' => 'sometimes|string|in:admin,moderator,user',
        ]);

        $query = User::with('roles');

        if (!empty($validated['search'])) {
            $search = $validated['search'];

            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                ->orWhere('email', 'like', "%{$search}%");
            });
        }

        if (!empty($validated['role'])) {
            $role = $validated['role'];

            $query->whereHas('roles', function ($q) use ($role) {
                $q->where('name', $role);
            });

            if ($role === 'user') {
                $query->whereDoesntHave('roles', function ($q) {
                    $q->whereIn('name', ['admin', 'moderator']);
                });
            }

            if ($role === 'moderator') {
                $query->whereDoesntHave('roles', function ($q) {
                    $q->where('name', 'admin');
                });
            }
        }

        $users = $query->latest()->get();

        return response()->json([
            'data' => $users,
            'total' => $users->count(),
        ]);
    }

    public function store(Request $request) {
        $this->authorize('create', User::class);    

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:25', 'min:2', 'regex:/^[\pL\s\-.\']+$/u'],
            'email' => ['required','email:rfc', 'string', 'max:40', 'unique:users,email'],
            'password' => ['required', 'string', 'confirmed', Password::min(12)->letters()->mixedCase()->numbers()->symbols()],
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => $validated['password'],
        ]);
        
        $user->assignRole('user');

        return response()->json([
            'user' => $this->formatUser($user),
        ], 201);
    }

    public function update(Request $request, User $user)
    {
        $this->authorize('update', $user);

        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:25', 'min:2', 'regex:/^[\pL\s\-.\']+$/u'],
            'role' => ['sometimes', 'required', 'string', 'exists:roles,name'],
        ]);

        $user->update([
            'name' => $validated['name'] ?? $user->name,
        ]);

        if (isset($validated['role'])) {
            $this->authorize('changeRole', $user);
            $user->syncRoles([$validated['role']]);
        }

        $user->load('roles');

        return response()->json([
            'message' => 'User updated successfully.',
            'user' => $user,
        ]);
    }



    public function ban(Request $request, User $user)
    {
        $this->authorize('ban', $user);

        $validated = $request->validate([
            'duration' => [
                'required',
                'in:unban,none,24_hours,7_days,30_days',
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
            '24_hours' => now()->addDay(),
            '7_days' => now()->addDays(7),
            '30_days' => now()->addDays(30)
        };

        $user->banned_at = now();
        $user->banned_until = $bannedUntil;
        $user->save();

        return response()->json([
            'message' => 'User banned successfully.',
            'user' => $user,
        ]);
    }
    
    public function destroy(User $user)
    {
        $this->authorize('delete', $user);

        $user->delete();

        return response()->json([
            'message' => 'User deleted successfully.',
        ]);
    }

    private function formatUser(User $user)
    {
        return array_merge(
            $user->toArray(),
            [
                'roles' => $user->getRoleNames(),
            ]
        );
    }
}

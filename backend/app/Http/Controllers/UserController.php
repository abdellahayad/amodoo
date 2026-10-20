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
            'per_page' => 'sometimes|integer|min:1|max:100',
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

        $perPage = 15;

        if (isset($validated['per_page'])) {
            $perPage = $validated['per_page'];
        }

        $users = $query->latest()->paginate($perPage);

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


    public function destroy(User $user)
    {
        $this->authorize('delete', $user);

        $user->delete();

        return response()->json([
            'message' => 'User deleted successfully',
        ]);
    }
}

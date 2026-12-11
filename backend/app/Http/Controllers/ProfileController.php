<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;

class ProfileController extends Controller
{
    public function show(Request $request)
    {
        return response()->json([
            'user' => $request->user(),
        ]);
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:25', 'min:2', 'regex:/^[\pL\s\-.\']+$/u'],
            'bio' => ['sometimes', 'nullable', 'string', 'max:500'],
            'country' => ['sometimes', 'nullable', 'string', 'max:30'],
            'gender' => ['sometimes', 'nullable', 'in:male,female'],
        ]);

        $user = $request->user();
        $user->update($validated);

        return response()->json([
            'user' => $user,
        ]);
    }

    public function avatar(Request $request)
    {
        $request->validate([
            'avatar' => ['required', 'image', 'mimes:jpeg,png,jpg,webp', 'max:2048'],
        ]);

        $user = $request->user();

        if ($user->avatar && Storage::disk('public')->exists($user->avatar))
            Storage::disk('public')->delete($user->avatar);

        $path = $request->file('avatar')->store('avatars', 'public');

        $user->update(['avatar' => $path]);

        return response()->json([
            'user' => $user->fresh(),
        ]);
    }

    public function publicProfile($id)
    {
        $user = User::find($id);

        if (! $user) {
            return response()->json(['message' => 'User not found.'], 404);
        }


        return response()->json([
            'user' => [
                'id'         => $user->id,
                'name'       => $user->name,
                'email'       => $user->email,
                'username'   => $user->username,
                'bio'        => $user->bio,
                'avatar_url' => $user->avatar_url,
                'country'    => $user->country,
                'gender'     => $user->gender,
                'created_at' => $user->created_at,
            ],
        ]);
    }

    public function changePassword(Request $request)
    {
        $user = $request->user();

        if (!$user->password) {
            return response()->json([
                'message' => 'Password changes are not available for accounts signed in with '.$user->provider.'.',
            ], 403);
        }

        $request->validate([
            'current_password' => ['required', 'string'],
            'password' => ['required', 'string', 'confirmed', Password::min(12)->letters()->mixedCase()->numbers()->symbols()],

        ]);

        if (! Hash::check($request->current_password, $user->password)) {
            return response()->json([
                'message' => 'Current password is incorrect',
            ], 422);
        }

        $user->update([
            'password' => $request->password,
        ]);
        return response()->json([
            'message' => 'Password updated successfully',
        ]);
    }
}
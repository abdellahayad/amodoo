<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Hash;

class ProfileController extends Controller
{

    // public function show(Request $request)
    // {
    //     $user = $request->user();

    //     return response()->json([
    //         'user' => array_merge($user->toArray(), [
    //             'avatar_url' => $user->avatar 
    //                 ? Storage::url($user->avatar) 
    //                 : Storage::url('avatars/default.png'),
    //         ]),
    //     ]);
    // }
    
    public function show(Request $request)
    {
        return response()->json([
            'user' => $request->user(),
        ]);
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'bio' => ['sometimes', 'nullable', 'string', 'max:1000'],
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
            'user' => $request->user(),
            'avatar_url' => Storage::url($path),
        ]);
    }

    public function publicProfile(User $user)
    {
        return response()->json([
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'bio' => $user->bio,
                'avatar_url' => $user->avatar
                    ? Storage::url($user->avatar)
                    : Storage::url('avatars/default.jpg'),
                'created_at' => $user->created_at,
            ]
        ]);
    }

    public function changePassword(Request $request)
    {

        $user = $request->user();

        if ($user->provider){
            return response()->json([
                            'message' => 'Password changes are not available for accounts signed in with '.$user->provider.'.',

            ], 403);
        }
        $request->validate([
            'current_password' => ['required', 'string'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        if (! Hash::check($request->current_password, $request->user()->password))
        {
            return response()->json([
                'message' => 'Current password is incorrect',
            ], 422);
        }

        $request->user()->update([
            'password' => $request->password,
        ]);

        return response()->json([
            'message' => 'Password updated successfully',
        ]);
    }
}

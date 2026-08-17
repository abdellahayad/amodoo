<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class UserController extends Controller
{
    /**
     * Display the specified user.
     */
    public function show(User $user)
    {
        return response()->json($user);
    }

    /**
     * Upload (or replace) the user's avatar.
     */
    public function uploadAvatar(Request $request, User $user)
    {
        $validated = $request->validate([
            'avatar' => 'required|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        // Drop the previous avatar so replaced files don't pile up on disk.
        if ($user->avatar) {
            Storage::disk('public')->delete($user->avatar);
        }

        $user->update([
            'avatar' => $validated['avatar']->store('avatars', 'public'),
        ]);

        return response()->json([
            'message' => 'Avatar uploaded successfully.',
            'data' => $user->fresh(),
        ]);
    }

    /**
     * Remove the user's avatar.
     */
    public function deleteAvatar(User $user)
    {
        if ($user->avatar) {
            Storage::disk('public')->delete($user->avatar);
            $user->update(['avatar' => null]);
        }

        return response()->json([
            'message' => 'Avatar removed successfully.',
        ]);
    }
}

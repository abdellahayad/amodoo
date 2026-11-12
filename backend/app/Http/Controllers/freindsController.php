<?php

namespace App\Http\Controllers;

use App\Models\Freinds;
use Illuminate\Http\Request;

class freindsController extends Controller
{
    public function index()
    {
        $current_user_id = auth()->id();
        $friends = Freinds::where('freinds.user_id', $current_user_id)
            ->join('users', 'freinds.freind_id', '=', 'users.id')
            ->select(
                'freinds.id',
                'freinds.user_id',
                'freinds.freind_id',
                'users.name as freind_name',
                'users.avatar as freind_avatar'
            )->get();
        return response()->json($friends, 200);
    }

    public function store(Request $request)
    {
        $current_user_id = auth()->id();
        $validated = $request->validate([
            'freind_id' => 'required|exists:users,id'
        ]);

        if ($validated['freind_id'] == $current_user_id) {
            return response()->json([
                'message' => 'You cannot add yourself as a friend'
            ], 400);
        }

        $isFriend = Freinds::where('user_id', $current_user_id)
            ->where('freind_id', $validated['freind_id'])
            ->exists();

        if ($isFriend) {
            return response()->json([
                'message' => 'This user is already your friend'
            ], 409);
        }

        $validated['user_id'] = $current_user_id;

        $freinds = Freinds::create($validated);
        return response()->json($freinds, 201);
    }

    public function destroy($id)
    {
        $current_user_id = auth()->id();
        $isfreind = Freinds::where('user_id', $current_user_id)
            ->where('freind_id', $id)->exists();
        if (!$isfreind) {
            return response()->json([
                'message' => 'this user are not your freind'
            ], 409);
        }
        $freind = Freinds::where('user_id', $current_user_id)
            ->where('freind_id', $id);

        $freind->delete();

        return response()->json([
            'message' => 'Friend deleted successfully'
        ], 200);
    }
}

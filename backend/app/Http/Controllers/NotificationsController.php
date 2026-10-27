<?php

namespace App\Http\Controllers;

// use App\Models\Channels;
use App\Models\Notifications;
use Illuminate\Http\Request;

class NotificationsController extends Controller
{
    public function index()
    {
        $current_user_id = auth()->id();
        $notifications = Notifications::where('receiver_id', $current_user_id)->get();
        return response()->json($notifications, 200);
    }

    public function store(Request $request)
    {
        $current_user_id = auth()->id();
        $validated = $request->validate([
            'receiver_id' => 'required|exists:users,id',
            'action' => 'required|in:created,updated,deleted',
            'message' => 'required|string',
            // 'type' => 'required|in:user,channel',
            'channel_id' => 'nullable|exists:channels,id',
            // compent by yadib until we add trip
            // 'trip_id' => 'nullable|exists:trips,id'
        ]);

        // if ($validated['channel_id']) {
        //     $isAdmin = Channels::where('id', $validated['channel_id'])
        //         ->where('channel_admin_id', $current_user_id)
        //         ->exists();

        //     if (!$isAdmin) {
        //         return response()->json([
        //             'message' => 'You are not the admin of this channel'
        //         ], 403);
        //     }
        // }

        $validated['sender_id'] = $current_user_id;
        $notification = Notifications::create($validated);
        return response()->json($notification, 201);
    }

    public function destroy($id)
    {
        $current_user_id = auth()->id();
        $notification = Notifications::findOrFail($id);
        if ($notification->__get('receiver_id') !== $current_user_id) {
            return response()->json([
                'message' => 'You cannot delete this notification'
            ], 403);
        }
        $notification->delete();
        return response()->json([
            'message' => 'Notification deleted successfully'
        ], 200);
    }
}

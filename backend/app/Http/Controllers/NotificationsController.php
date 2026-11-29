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
        $notifications = Notifications::where('receiver_id', $current_user_id)->latest()->get();
        return response()->json($notifications, 200);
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

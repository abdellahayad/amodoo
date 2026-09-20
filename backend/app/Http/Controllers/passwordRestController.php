<?php

namespace App\Http\Controllers;

use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use phpseclib3\Crypt\Hash;

class passwordRestController extends Controller
{
    public function sendCode(Request $request)
    {
        $request->validate([
            'email' => ['required', 'email'],
        ]);

        $user = User::where('email', $request->email)->first;

        if (! $user) {
            return response()->json([
                'message' => 'If that email exists, a code has been sent.'
            ]);
        }

        DB::table('password_reset_code')->where('email', $request->email)->delete();

        $code = (string) random_int(1000000, 999999);

        DB::table('password_reset_code')->insert([
            'email' => $request->email,
            'code' => Hash::make($code),
            'expires_at' => Carbon::now()->addMinute(10),
            'created_at' => Carbon::now(),
            'updated_at' => Carbon::now(),
        ]);

        Mail::raw(
            "your password reset code id : {$code}\n.this code expires in 10 minutes.",
            function ($message) use ($request) {
                $message->to($request->email)->subject("password reset code");
            }
        );

        return response()->json([
            'message' => 'If that email exists, a code has been sent.'
        ]);
    }

    public function verifyCode(Request $request)
    {
        $request->validate([
            'email' => ['required', 'email'],
            'code' => ['required', 'string'],
        ]);

        $record = DB::table('password_reset_code')->where('email', $request->email)->first();
        if (! $record || Carbon::parse($record->expires_at)->isPast()) {
            return response()->json([
                'message' => 'code expired or invalid',
            ], 422);
        }

        if (! Hash::check($request->code, $record->code)){
            return response()->json([
                'message' => 'invalid code.',
            ], 422);
        }

        return response()->json(['message' => 'code verified.']);
    }
}

<?php

namespace App\Http\Controllers;

use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use Illuminate\Validation\Rules\Password;

class PasswordResetController extends Controller
{
    public function sendCode(Request $request)
    {
        $request->validate([
            'email' => ['required', 'email'],
        ]);

        $user = User::where('email', $request->email)->first();
        
        if (! $user) {
            return response()->json([
                'message' => 'If that email exists, a code has been sent.'
            ]);
        }
        
        if (!$user->password) {
             return response()->json([
                 'message' => 'This account uses Google login. You cannot reset the password here.'
             ], 422);
        }

        DB::table('password_reset_code')->where('email', $request->email)->delete();

        $code = (string) random_int(100000, 999999);

        DB::table('password_reset_code')->insert([
            'email' => $request->email,
            'code' => Hash::make($code),
            'expires_at' => Carbon::now()->addMinutes(10),
            'created_at' => Carbon::now(),
            'updated_at' => Carbon::now(),
        ]);

        Mail::html("
        <!DOCTYPE html>
        <html>
        <head>
        <meta charset='utf-8'>
        <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f6f8; margin: 0; padding: 24px; }
            .card { max-width: 480px; margin: 0 auto; background: #ffffff; border-radius: 8px; padding: 32px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
            .title { font-size: 20px; font-weight: 700; color: #1a202c; margin-bottom: 12px; }
            .text { color: #4a5568; font-size: 15px; line-height: 1.5; margin-bottom: 20px; }
            .code-box { background-color: #f7fafc; border: 1px dashed #cbd5e0; border-radius: 6px; padding: 16px; text-align: center; font-size: 32px; font-weight: 700; letter-spacing: 6px; color: #2b6cb0; margin-bottom: 20px; }
            .footer { font-size: 13px; color: #a0aec0; text-align: center; margin-top: 24px; border-top: 1px solid #edf2f7; padding-top: 16px; }
        </style>
        </head>
        <body>
        <div class='card'>
            <div class='title'>Password Reset Code</div>
            <div class='text'>We received a request to reset your password. Use the verification code below:</div>
            <div class='code-box'>{$code}</div>
            <div class='text'>This code will expire in <strong>10 minutes</strong>.</div>
            <div class='footer'>If you did not request a password reset, no further action is required.</div>
        </div>
        </body>
        </html>
        ", function ($message) use ($request) {
            $message->to($request->email)
                    ->subject('Your Password Reset Code');
        });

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

    public function resetPassword(Request $request)
    {
        $request->validate([
            'email' => ['required', 'email'],
            'code' => ['required', 'string'],
            'password' => ['required', 'string', 'confirmed', Password::min(12)->letters()->mixedCase()->numbers()->symbols()],

        ]);

        $user = DB::transaction(function () use ($request){


            $record = DB::table('password_reset_code')
                ->where('email', $request->email)
                ->lockForUpdate()
                ->first();

            if (! $record || Carbon::parse($record->expires_at)->isPast() || !Hash::check($request->code, $record->code))
            {
                throw ValidationException::withMessages([
                    'code' => ['Invalid or expired code.'],
                ]);
            }


            $user = User::where('email', $request->email)->lockForUpdate()->first();
            $user->update([
                'password' => $request->password,
            ]);

            DB::table('password_reset_code')->where('email', $request->email)->delete();

            return $user;
        });

        return response()->json([
            'message' => 'Password reset Successfully.',
            'user' => $user->fresh(),
        ], 200);
    }
}
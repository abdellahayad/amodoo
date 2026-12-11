<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use PragmaRX\Google2FA\Google2FA;
use App\Models\User;
use Illuminate\Support\Facades\Auth;

class TwoFactorController extends Controller
{
    public function setup(Request $request)
    {
        $user = $request->user();

        if ($user->two_factor_confirmed_at) {
            return response()->json([
                'message' => '2FA is already enabled.'
            ], 409);
        }

        $google2fa = new Google2FA();
        $secret = $google2fa->generateSecretKey();

        $user->forceFill([
            'two_factor_secret' => $secret,
            'two_factor_confirmed_at' => null,
        ])->save();

        $qrCodeUrl = $google2fa->getQRCodeUrl(
            config('app.name'),
            $user->email,
            $secret
        );

        return response()->json([
            'secret' => $secret,
            'qr_code_url' => $qrCodeUrl,
        ]);
    }

    public function confirm(Request $request)
    {
        $request->validate([
            'code' => 'required|string'
        ]);

        $user = $request->user();
        $google2fa = new Google2FA();

        if (! $google2fa->verifyKey($user->two_factor_secret, $request->code, 2)){
            return response()->json([
                'message' => 'invalid verification code.'
            ], 422);
        }

        $user->forceFill([
            'two_factor_confirmed_at' => now(),
        ])->save();

        return response()->json([
            'message' => '2FA has been successfully enabled.',
        ]);
    }

    public function verify(Request $request)
    {
        $request->validate([
            'code' => 'required|string'
        ]);

        $userId = $request->session()->get('2fa:user:id');

        if (! $userId){
            return response()->json([
                'message' => 'No pending 2FA challenge.'
            ], 400);
        }


        $google2fa = new Google2FA();

        $user = User::find($userId);

        if (! $user) {
            $request->session()->forget('2fa:user:id');
            return response()->json(['message' => 'User not found.'], 404);
        }

        if ($user->isBanned()) {
            $request->session()->forget('2fa:user:id');
            return response()->json(['message' => $user->banMessage()], 403);
        }

        if (! $google2fa->verifyKey($user->two_factor_secret, $request->code, 1)){
            return response()->json([
                'message' => 'Invalid 2FA code.'
                ], 422);
        }

        $request->session()->forget('2fa:user:id');
        
        Auth::login($user);
        $request->session()->regenerate();

        return response()->json([
            'user' => array_merge($user->toArray(), [
                'roles' => $user->getRoleNames(),
            ]),
        ]);
    }

    public function disable(Request $request)
    {
        $request->validate([
            'code' => 'required|string',
        ]);

        $user = $request->user();

        if (! (new Google2FA())->verifyKey($user->two_factor_secret, $request->code, 1)) {
            return response()->json([
                'message' => 'Invalid 2FA code.'
            ], 422);
        }

        $user->forceFill([
            'two_factor_secret' => null,
            'two_factor_confirmed_at' => null,
        ])->save();

        return response()->json([
            'message' => '2FA has been disabled.'
        ]);
    }
}
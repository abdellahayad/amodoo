<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Laravel\Socialite\Facades\Socialite;
use Laravel\Socialite\Two\InvalidStateException;
use Exception;


class SocialAuthController extends Controller
{
    public function redirect(string $provider)
    {
        return Socialite::driver($provider)
            ->with(['prompt' => 'select_account'])
            ->redirect();
    }

    public function callback(Request $request, string $provider)
    {
        $appUrl = rtrim(config('app.url'), '/');
        try {
            $socialUser = Socialite::driver($provider)->user();
        } catch (InvalidStateException $e) {
            return redirect($appUrl .'/login?error=invalid_state');
        } catch (Exception $e) {
            return redirect($appUrl .'/login?error=auth_failed');
        }

        $user = User::where('provider', $provider)
            ->where('provider_id', $socialUser->getId())
            ->first();

        if (! $user) {
            $user = User::where('email', $socialUser->getEmail())->first();

            if ($user) {
                $user->update([
                    'provider' => $provider,
                    'provider_id' => $socialUser->getId(),
                ]);
            } else {
                $user = User::create([
                    'name' => $socialUser->getName(),
                    'email' => $socialUser->getEmail(),
                    'provider' => $provider,
                    'provider_id' => $socialUser->getId(),
                    'avatar' => $socialUser->getAvatar(),
                ]);
            }
                
        }
        
        if ($user && $user->isBanned()) {
            return redirect($appUrl .'/login?error=banned');
        }

        if ($user->two_factor_confirmed_at) {
            $request->session()->put('2fa:user:id', $user->id);

           return redirect($appUrl .'/login?2fa=pending');
        }
        if (!$user->hasAnyRole())
            $user->assignRole('user');

        Auth::login($user);
        $request->session()->regenerate();
        if ($user->hasAnyRole(['admin', 'moderator']))
            return redirect($appUrl .'/admin');
        return redirect($appUrl .'/profile');
    }
}
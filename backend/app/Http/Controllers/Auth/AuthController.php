<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use Illuminate\Validation\Rules\Password;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:25', 'min:2', 'regex:/^[\pL\s\-.\']+$/u'],
            'email' => ['required','email:rfc', 'string', 'max:40', 'unique:users,email'],
            'password' => ['required', 'string', 'confirmed', Password::min(12)->letters()->mixedCase()->numbers()->symbols()],
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => $validated['password'],
        ]);
        
        $user->assignRole('user');
    
        Auth::login($user);
        $request->session()->regenerate();

        return response()->json([
            'user' => $this->formatUser($user),
        ], 201);
    }

    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email' => ['required', 'string', 'email'],
            'password' => ['required', 'string'],
        ]);

        if (! Auth::attempt($credentials)) {
            throw ValidationException::withMessages([
                'email' => ['These credentials do not match our records.'],
            ]);
        }

        $user = Auth::user();

        if ($user && $user->isBanned()) {
            $message = $user->banMessage();
            Auth::guard('web')->logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            throw ValidationException::withMessages([
                'email' => [$message],
            ]);
        }

        if ($user->two_factor_confirmed_at) {
            Auth::guard('web')->logout();

            $request->session()->put('2fa:user:id', $user->id);

            return response()->json([
                'two_factor_required' => true,
            ]);
        }

        $request->session()->regenerate();

        return response()->json([
            'user' => $this->formatUser($user),
        ]);
    }

    public function logout(Request $request)
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json([
            'message' => 'Logged out successfully.',
        ]);
    }

    public function me(Request $request)
    {
        $user = $request->user();

        if (! $user) {
            return response()->json([
                'user' => null,
            ]);
        }
        return response()->json([
            'user' => $this->formatUser($user),
        ]);
    }

    private function formatUser(User $user)
    {
        return array_merge(
            $user->toArray(),
            [
                'roles' => $user->getRoleNames(),
            ]
        );
    }
}
<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Spatie\Permission\Traits\HasRoles;
use Illuminate\Support\Str;

class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
   use HasApiTokens, HasFactory, Notifiable, HasRoles;

    protected $fillable = [
        'name',
        'email',
        'password',
        'avatar',
        'bio',
        'provider',
        'provider_id',
        'country',
        'gender',
    ];

    protected $hidden = [
        'password',
        'remember_token',
        'two_factor_secret',
        'two_factor_recovery_codes',
    ];


    protected static function booted(): void
    {
        static::creating(function (User $user) {
            if (!empty($user->username)) {
                return;
            }

            $baseUsername = Str::lower(Str::slug($user->name ?: 'user', '_'));

            $baseUsername = $baseUsername ?: 'user';
            $username = $baseUsername;
            $counter = 1;

            while (static::where('username', $username)->exists()) {
                $username = $baseUsername . '_' . $counter;
                $counter++;
            }
            $user->username = $username;
        });
    }

    protected $appends = ['avatar_url', 'has_password'];

    protected function hasPassword(): Attribute
    {
        return Attribute::make(
            get: fn() => ! is_null($this->password),
        );
    }

    protected function avatarUrl(): Attribute
    {
        return Attribute::make(
            get: fn() => $this->avatar
                ? (str_starts_with($this->avatar, 'https')
                    ? $this->avatar
                    : asset('storage/' . $this->avatar))
                : asset('images/default-avatar.png'),
        );
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'two_factor_secret' => 'encrypted',
            'two_factor_recovery_codes' => 'encrypted:array',
            'two_factor_confirmed_at' => 'datetime',
            'banned_at' => 'datetime',
            'banned_until' => 'datetime',
        ];
    }

    public function trips(): HasMany
    {
        return $this->hasMany(Trip::class, "owner_id");
    }
    
    public function friends_requests() : HasMany
    {
        return $this->hasMany(FriendsRequest::class);
    }

    public function isBanned(): bool
    {
        if (! $this->banned_at) {
            return false;
        }

        return $this->banned_until === null || $this->banned_until->isFuture();
    }

    public function banMessage(): string
    {
        if ($this->banned_until === null) {
            return 'Your account has been permanently banned.';
        }

        return 'Your account is banned until ' .
            $this->banned_until->toDayDateTimeString() . '.';
    }
    
}

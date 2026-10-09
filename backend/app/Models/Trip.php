<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Trip extends Model
{
    use HasFactory;

    protected $fillable = [
        'title', 'destination', 'crew', 'visibility', 'stat', 'cover', 'day_number', 'start_date', 'end_date', 'owner_id',
    ];

    protected $casts = [
        'start_date' => 'date',
        'end_date' => 'date',
    ];

    protected $appends = ['cover_url'];

    protected static function booted(): void
    {
        static::created(function (Trip $trip) {
            $trip->members()->firstOrCreate(
                ['user_id' => $trip->owner_id],
                ['role' => 'owner', 'status' => 'accepted'],
            );

            $trip->channel()->firstOrCreate(
                [],
                [
                    'channel_admin_id' => $trip->owner_id,
                    'channel_name' => $trip->title,
                    'trip_id' => $trip->id
                ]
                )->channelMembers()->firstOrCreate([
                    'user_id' => $trip->owner_id,
            ]);
        });
    }

    protected function coverUrl(): Attribute
    {
        return Attribute::make(
            get: fn () => $this->cover
                ? (str_starts_with($this->cover, 'http')
                    ? $this->cover
                    : asset('storage/'.$this->cover))
                : null,
        );
    }

    public function owner(): BelongsTo
    {
        return $this->belongsTo(User::class, 'owner_id');
    }

    public function members(): HasMany
    {
        return $this->hasMany(TripMember::class, 'trip_id');
    }

    public function channel() {
        return $this->hasOne(Channels::class, 'trip_id');
    }
}

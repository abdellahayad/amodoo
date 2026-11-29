<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Trip extends Model
{
    use HasFactory;

    protected $fillable = [
        'title', 'destination', 'crew', 'visibility', 'stat',
        'cover', 'day_number', 'start_date', 'end_date', 'owner_id',
    ];

    public function getStatAttribute($value)
    {
        if ($this->end_date < today())
        {
            return 'past';
        }
        return $value;
    }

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
                ['role' => 'owner', 'status' => 'accepted']
            );

            $channel = $trip->channel()->firstOrCreate([], [
                'channel_admin_id' => $trip->owner_id,
                'channel_name' => $trip->title,
                'trip_id' => $trip->id,
            ]);

            $channel->channelMembers()->firstOrCreate(['user_id' => $trip->owner_id]);
        });
    }

    protected function coverUrl(): Attribute
    {
        return Attribute::get(fn () => asset('storage/' . $this->cover));
    }

    public function owner(): BelongsTo
    {
        return $this->belongsTo(User::class, 'owner_id');
    }

    public function members(): HasMany
    {
        return $this->hasMany(TripMember::class, 'trip_id');
    }

    public function itineraryItems(): HasMany
    {
        return $this->hasMany(ItineraryItem::class, 'trip_id');
    }

    public function channel(): HasOne
    {
        return $this->hasOne(Channels::class, 'trip_id');
    }
    public function acceptedMembersCount(): int
    {
        return $this->members()->where('status', 'accepted')->count();
    }

    public function isFull(): bool
    {
        return $this->acceptedMembersCount() >= $this->crew;
    }
}
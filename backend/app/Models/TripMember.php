<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TripMember extends Model
{
    protected $fillable = [
        'trip_id',
        'user_id',
        'role',
        'status',
    ];

    public function ownerTrip(): BelongsTo
    {
        return $this->belongsTo(Trip::class, 'trip_id');
    }

    public function ownerUser(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    // protected static function booted(): void
    // {
    //     static::created(function (TripMember $member) {
    //         $channel = $member->trip->channel;

    //         if ($channel) {
    //             $channel->channelMembers()->firstOrCreate([
    //                 'user_id' => $member->user_id,
    //             ]);
    //         }
    //     });
    // }
}

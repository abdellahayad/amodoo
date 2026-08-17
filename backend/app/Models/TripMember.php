<?php

namespace App\Models;

use Database\Factories\TripMemberFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TripMember extends Model
{
    /** @use HasFactory<TripMemberFactory> */
    use HasFactory;

    protected $fillable = ['trip_id', 'user_id', 'role', 'status'];

    public function ownerTrip(): BelongsTo
    {
        return $this->belongsTo(Trip::class, "trip_id");
    }

    public function ownerUser(): BelongsTo
    {
        return $this->belongsTo(User::class, "user_id");
    }
}

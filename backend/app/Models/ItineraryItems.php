<?php

namespace App\Models;

use Database\Factories\ItineraryItemsFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphMany;

class ItineraryItems extends Model
{
    /** @use HasFactory<ItineraryItemsFactory> */
    use HasFactory;

    protected $fillable = ['trip_id', 'day_number', 'title', 'category',
        'location_name', 'position', 'note', 'created_by'];

    protected $casts = [
        'day_number' => 'integer',
        'position'   => 'integer',
        'created_at' => 'datetime',
    ];

    public function trip(): BelongsTo
    {
        return $this->belongsTo(Trip::class, "trip_id");
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, "created_by");
    }

    public function files(): MorphMany
    {
        return $this->morphMany(Files::class, 'fileable');
    }

}

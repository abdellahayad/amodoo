<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Database\Factories\TripFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphMany;
use Illuminate\Database\Eloquent\Relations\MorphOne;
use Illuminate\Support\Facades\Storage;

class Trip extends Model
{
    /** @use HasFactory<TripFactory> */
    use HasFactory;

    protected $fillable = [
        'title', 'destination', 'crew', 'visibility' , 'stat' ,'start_date', 'end_date', 'owner_id'
    ];

    protected $casts = [
        'start_date' => 'date',
        'end_date' => 'date'
    ];

    protected $appends = ['cover_url'];

    public function owner(): BelongsTo
    {
        return $this->belongsTo(User::class, "owner_id");
    }

    public function files(): MorphMany
    {
        return $this->morphMany(Files::class, 'fileable');
    }
    
    public function cover(): MorphOne
    {
        return $this->morphOne(Files::class, 'fileable')
            ->where('mime_type', 'like', 'image/%')
            ->latestOfMany();
    }

    public function coverUrl(): Attribute
    {
        return Attribute::get(
            fn () => $this->cover ? Storage::disk('public')->url($this->cover->path): null
        );
    }
}

<?php

namespace App\Models;

use Database\Factories\ItineraryItemsFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ItineraryItems extends Model
{
    /** @use HasFactory<ItineraryItemsFactory> */
    use HasFactory;

    protected $fillable = ['trip_id', 'day_number', 'location_name', 'detail', 'start_time'];

    protected $casts = [
        'day_number' => 'integer',
    ];
}

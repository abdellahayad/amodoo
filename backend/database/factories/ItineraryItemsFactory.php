<?php

namespace Database\Factories;

use App\Models\ItineraryItems;
use App\Models\Trip;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ItineraryItems>
 */
class ItineraryItemsFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
        'trip_id' => Trip::factory(),
        'day_number' => fake()->numberBetween(1, 15),
        'location_name' => fake()->city(),
        'detail' => fake()->sentence(),
        'start_time' => fake()->time('H:i')
    ];
    }
}

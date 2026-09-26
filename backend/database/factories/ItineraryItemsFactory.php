<?php

namespace Database\Factories;

use App\Models\ItineraryItems;
use App\Models\Trip;
use App\Models\User;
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
            'day_number' => fake()->randomDigit(),
            'title' => fake()->sentence(3),
            'category' => fake()->randomElement(['place', 'food', 'lodging', 'activity', 'transport']),
            'location_name' => fake()->city(),
            'position' => fake()->randomDigit(),
            'note' => fake()->paragraph(),
            'created_by' => User::factory()
        ];
    }
}

<?php

namespace Database\Factories;

use App\Models\Trip;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;
/**
 * @extends Factory<Trip>
 */

class TripFactory extends Factory
{
    public function definition(): array
    {
        $dayNumber = fake()->numberBetween(3, 15);

        $startDate = fake()->dateTimeBetween('now', '+4 months');

        $endDate = (clone $startDate)->modify("+{$dayNumber} days");

        $natureImages = [
    // Mountains
    'https://images.unsplash.com/photo-1470770841072-f978cf4d019e',
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470',
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b',
    'https://images.unsplash.com/photo-1500534623283-312aade485b7',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e',
    'https://images.unsplash.com/photo-1500534314209-a25ed2c8e8b7',

    // Forests
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e',
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05',
    'https://images.unsplash.com/photo-1448375240586-882707db888b',
    'https://images.unsplash.com/photo-1511497584788-876760111969',

    // Lakes and rivers
    'https://images.unsplash.com/photo-1439853949127-fa647821eba0',
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470',
    'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8',

    // Waterfalls
    'https://images.unsplash.com/photo-1433086966358-54859d0ed716',
    'https://images.unsplash.com/photo-1511497584788-876760111969',

    // Beaches and oceans
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
    'https://images.unsplash.com/photo-1518837695005-2083093ee35b',

    // Landscapes and sunsets
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee',
    'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8',
];

        return [
            'title' => fake()->sentence(2),

            'destination' => fake()->city() . ', ' . fake()->country(),

            'crew' => fake()->numberBetween(2, 6),

            'visibility' => fake()->randomElement([
                'public',
                'private',
            ]),

            'stat' => fake()->randomElement([
                'all',
                'planning',
                'confirmed',
                'past',
            ]),

            'cover' => fake()->randomElement($natureImages)
                . '?auto=format&fit=crop&w=640&h=480',

            'day_number' => $dayNumber,

            'start_date' => $startDate,

            'end_date' => $endDate,

            'owner_id' => User::factory(),
        ];
    }
}

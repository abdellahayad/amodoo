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
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {   
        $title = fake()->sentence(2);
        $startDate = fake()->dateTimeBetween('now', '+4 months');

        return [
            'title' => $title,
            'destination' => fake()->city() . ', ' . fake()->country(),
            'crew' => fake()->numberBetween(2, 15),
            'visibility' => fake()->randomElement(['public', 'private']),
            'stat' => fake()->randomElement(['all', 'planning', 'confirmed', 'past']),
            'cover' => fake()->imageUrl(640, 480, 'animals', true),
            'day_number' => fake()->numberBetween(3,15),
            'start_date' => $startDate,
            'end_date' => fake()->dateTimeInInterval($startDate, '+3 weeks'),
            'owner_id' => User::factory(),
        ];
    }
}
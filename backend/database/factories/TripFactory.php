<?php

namespace Database\Factories;

use App\Models\Trip;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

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
        $startDate = fake()->dateTimeBetween('now', '+6 months');

        return [
            'title' => fake()->sentence(3),
            'destination' => fake()->city() . ', ' . fake()->country(),
            'start_date' => $startDate,
            'end_date' => fake()->dateTimeInInterval($startDate, '+3 weeks'),
            'owner_id' => User::factory(),
        ];
    }
}

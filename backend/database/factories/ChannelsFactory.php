<?php

namespace Database\Factories;

use App\Models\Channels;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class ChannelsFactory extends Factory
{
    protected $model = Channels::class;

    public function definition(): array
    {
        return [
            'channel_name' => fake()->unique()->words(2, true),
            'channel_admin_id' => User::factory(),
        ];
    }
}

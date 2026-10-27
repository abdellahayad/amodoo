<?php

namespace Database\Factories;

use App\Models\User;
use App\Models\Channels;
use Illuminate\Database\Eloquent\Factories\Factory;

class NotificationsFactory extends Factory
{
    public function definition(): array
    {
        return [
            'sender_id' => User::query()->inRandomOrder()->value('id'),
            'receiver_id' => User::query()->inRandomOrder()->value('id'),
            'action' => fake()->randomElement([
                'created',
                'updated',
                'deleted',
            ]),
            'message' => fake()->sentence(),
            'channel_id' => Channels::query()->inRandomOrder()->value('id'),
            // compent by yadib until we add trip

            // 'trip_id' => null,
        ];
    }
}
<?php

namespace Database\Factories;

use App\Models\Messages;
use App\Models\User;
use App\Models\Channels;
use Illuminate\Database\Eloquent\Factories\Factory;

class MessagesFactory extends Factory
{
    protected $model = Messages::class;

    public function definition(): array
    {
        return [
            'body' => fake()->sentences(
                fake()->numberBetween(1, 3),
                true
            ),
            'sender_id' => User::factory(),
            'receiver_user_id' => null,
            'receiver_channel_id' => Channels::factory(),
            'type_of_chat' => 'channel',
        ];
    }
}

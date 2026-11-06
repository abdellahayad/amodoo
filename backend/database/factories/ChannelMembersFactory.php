<?php

namespace Database\Factories;

use App\Models\ChannelMembers;
use App\Models\Channels;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class ChannelMembersFactory extends Factory
{
    protected $model = ChannelMembers::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'channel_id' => Channels::factory(),
        ];
    }
}

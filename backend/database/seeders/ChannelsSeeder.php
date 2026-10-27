<?php

namespace Database\Seeders;

use App\Models\Channels;
use App\Models\ChannelMembers;
use App\Models\Messages;
use App\Models\User;
// use App\Models\Trip;
use Illuminate\Database\Seeder;
use RuntimeException;

class ChannelsSeeder extends Seeder
{
    public function run(): void
    {
        $users = User::orderBy('id')->take(20)->get();
        // $trips = Trip::orderBy('id')->take(4)->get();

        // if ($users->count() < 20) {
        //     throw new RuntimeException(
        //         'You need at least 20 existing users.'
        //     );
        // }

        // if ($trips->count() < 4) {
        //     throw new RuntimeException(
        //         'You need at least 4 existing trips.'
        //     );
        // }

        $groups = $users->chunk(5);

        foreach ($groups as $index => $members) {
            // $trip = $trips[$index];
            $admin = $members->first();

            // Create a channel associated with an existing trip.
            $channel = Channels::create([
                'channel_name' => 'Channel ' . ($index + 1),
                'channel_admin_id' => $admin->id,
                // 'trip_id' => $trip->id,
            ]);

            // Add all five users to the channel.
            foreach ($members as $member) {
                ChannelMembers::create([
                    'user_id' => $member->id,
                    'channel_id' => $channel->id,
                ]);
            }

            // Generate between 10 and 20 random messages.
            $messageCount = fake()->numberBetween(10, 20);

            for ($i = 0; $i < $messageCount; $i++) {
                Messages::create([
                    'body' => fake()->sentences(
                        fake()->numberBetween(1, 3),
                        true
                    ),
                    'sender_id' => $members->random()->id,
                    'receiver_user_id' => null,
                    'receiver_channel_id' => $channel->id,
                    'type_of_chat' => 'channel',
                ]);
            }
        }
    }
}

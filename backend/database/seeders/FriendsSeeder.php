<?php

namespace Database\Seeders;

use App\Models\Friends;
use App\Models\User;
use Illuminate\Database\Seeder;

class FriendsSeeder extends Seeder
{
    public function run(): void
    {
        $users = User::orderBy('id')
            ->take(10)
            ->get();

        Friends::withoutEvents(function () use ($users) {

            foreach ($users as $user) {
                foreach ($users as $friend) {

                    if ($user->id == $friend->id) {
                        continue;
                    }

                    Friends::firstOrCreate([
                        'user_id' => $user->id,
                        'friend_id' => $friend->id,
                    ]);
                }
            }
        });
    }
}

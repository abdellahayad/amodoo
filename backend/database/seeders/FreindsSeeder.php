<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use App\Models\User;

class FreindsSeeder extends Seeder
{
    public function run(): void
    {
        $users = User::pluck('id');

        foreach ($users as $userId) {

            // Get all users except the current user
            $others = $users->reject(fn($id) => $id == $userId);

            // Need at least 2 other users
            if ($others->count() < 2) {
                continue;
            }

            // Random number between 2 and 5
            $numberOfFriends = rand(2, min(5, $others->count()));

            // Select random friends
            $friends = $others->random($numberOfFriends);

            foreach ($friends as $friendId) {
                DB::table('friends_requests')->insertOrIgnore([
                    'user_id' => $userId,
                    'friend_id' => $friendId,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }
    }
}
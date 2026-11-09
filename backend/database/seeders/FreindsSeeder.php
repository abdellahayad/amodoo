<?php

namespace Database\Seeders;

use App\Models\Freinds;
use App\Models\User;
use Illuminate\Database\Seeder;

class FreindsSeeder extends Seeder
{
    public function run(): void
    {
        $users = User::orderBy('id')
            ->take(10)
            ->get();

        Freinds::withoutEvents(function () use ($users) {

            foreach ($users as $user) {
                foreach ($users as $friend) {

                    if ($user->id == $friend->id) {
                        continue;
                    }

                    Freinds::firstOrCreate([
                        'user_id' => $user->id,
                        'freind_id' => $friend->id,
                    ]);
                }
            }
        });
    }
}

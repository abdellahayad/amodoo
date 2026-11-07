<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Notifications;
use Illuminate\Database\Seeder;

class NotificationsSeeder extends Seeder
{
    public function run(): void
    {
        $users = User::all();

        foreach ($users as $user) {
            Notifications::factory()->count(10)->create([
                'receiver_id' => $user->id,
            ]);
        }
    }
}
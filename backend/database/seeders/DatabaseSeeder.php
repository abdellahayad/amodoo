<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        User::factory(100)->create()->each->assignRole('user');

        $seeders = [
            TripSeeder::class,
                // TripMemberSeeder::class,
                // ItineraryItemsSeeder::class,
            ChannelsSeeder::class,
                // NotificationsSeeder::class,
            AdminUserSeeder::class,
            FriendsSeeder::class,
        ];

        foreach ($seeders as $seeder) {
            try {
                $this->call($seeder);
            } catch (\Throwable $e) {
                $this->command->error("Seeder failed: {$seeder}");
                $this->command->error($e->getMessage());
            }
        }
    }
}

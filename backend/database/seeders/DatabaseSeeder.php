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
        $this->call([
            RolesAndPermissionsSeeder::class,
        ]);
        
        User::factory(100)->create()->each->assignRole('user');

        $this->call([
            TripSeeder::class,
            // TripMemberSeeder::class,
            // ItineraryItemsSeeder::class,
            // RolesAndPermissionsSeeder::class,
            ChannelsSeeder::class,
            // NotificationsSeeder::class,
            AdminUserSeeder::class,
            FriendsSeeder::class
        ]);
    }
}

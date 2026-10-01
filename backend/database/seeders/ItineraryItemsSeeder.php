<?php

namespace Database\Seeders;

use App\Models\ItineraryItems;
use App\Models\Trip;
use App\Models\User;
use Illuminate\Database\Seeder;

class ItineraryItemsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        ItineraryItems::factory(20)
            ->recycle(User::all())
            ->recycle(Trip::all())
            ->create();
    }
}

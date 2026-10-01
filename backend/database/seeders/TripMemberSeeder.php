<?php

namespace Database\Seeders;

use App\Models\Trip;
use App\Models\TripMember;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TripMemberSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        TripMember::factory(20)
            ->recycle(User::all())
            ->recycle(Trip::all())
            ->create();
    }
}

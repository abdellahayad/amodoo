<?php

// namespace Database\Seeders;

// use App\Models\Trip;
// use App\Models\TripMember;
// use App\Models\User;
// use Illuminate\Database\Seeder;

// class TripMemberSeeder extends Seeder
// {
//     /**
//      * Run the database seeds.
//      */
//     public function run(): void
//     {
//         $users = User::all();

//         foreach (Trip::all() as $trip) {
//             $others = $users->where('id', '!=', $trip->owner_id)->shuffle()->take(3);

//             foreach ($others as $user) {
//                 TripMember::firstOrCreate(
//                     ['trip_id' => $trip->id, 'user_id' => $user->id],
//                     [
//                         'role' => fake()->randomElement(['viewer', 'editor']),
//                         'status' => fake()->randomElement(['pending', 'accepted']),
//                     ],
//                 );
//             }
//         }
//     }
// }
<?php

// namespace Database\Factories;

// use App\Models\Trip;
// use App\Models\TripMember;
// use App\Models\User;
// use Illuminate\Database\Eloquent\Factories\Factory;

// /**
//  * @extends Factory<TripMember>
//  */
// class TripMemberFactory extends Factory
// {
//     /**
//      * Define the model's default state.
//      *
//      * @return array<string, mixed>
//      */
//     public function definition(): array
//     {
//         return [
//             'trip_id' => Trip::factory(), 
//             'user_id' => User::factory(),
//             'role' => fake()->randomElement(['owner', 'member', 'moderator']),
//             'status' => fake()->randomElement(['pending', 'accepted', 'rejected']),
//         ];
//     }
// }
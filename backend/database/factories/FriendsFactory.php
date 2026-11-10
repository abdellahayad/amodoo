
<?php

namespace Database\Factories;

use App\Models\Friends;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class FriendsFactory extends Factory
{
    protected $model = Friends::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'friend_id' => User::factory(),
        ];
    }
}

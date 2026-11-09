
<?php

namespace Database\Factories;

use App\Models\Freinds;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class FreindsFactory extends Factory
{
    protected $model = Freinds::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'freind_id' => User::factory(),
        ];
    }
}

<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        DB::table('trips')->orderBy('id')->chunkById(100, function ($trips) {
            foreach ($trips as $trip) {
                DB::table('trip_members')->updateOrInsert(
                    ['trip_id' => $trip->id, 'user_id' => $trip->owner_id],
                    [
                        'role' => 'owner',
                        'status' => 'accepted',
                        'created_at' => now(),
                        'updated_at' => now(),
                    ],
                );
            }
        });

        if (! Schema::hasIndex('trip_members', 'trip_members_trip_id_user_id_unique')) {
            Schema::table('trip_members', function (Blueprint $table) {
                $table->unique(['trip_id', 'user_id']);
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasIndex('trip_members', 'trip_members_trip_id_user_id_unique')) {
            Schema::table('trip_members', function (Blueprint $table) {
                $table->dropUnique(['trip_id', 'user_id']);
            });
        }
    }
};

<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('trip_members', function (Blueprint $table) {
            $table->id();
            $table->foreignId("trip_id")->constrained("trips")->onDelete('cascade');
            $table->foreignId("user_id")->constrained("users")->onDelete('cascade');
            $table->unique(['trip_id', "user_id"]);
            $table->enum('role', ['owner', 'member', 'moderator']);
            $table->enum('status', ['pending', 'accepted', 'rejected']);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('trip_members');
    }
};


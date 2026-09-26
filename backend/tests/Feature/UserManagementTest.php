<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use PHPUnit\Framework\Attributes\Test;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class UserManagementTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
    // $this->withoutExceptionHandling(); 
        Role::firstOrCreate(['name' => 'admin']);
        Role::firstOrCreate(['name' => 'moderator']);
        Role::firstOrCreate(['name' => 'user']);
        Role::firstOrCreate(['name' => 'guest']);
    }

    #[Test]
    public function authorized_admin_can_list_users(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('admin');

        $response = $this->actingAs($admin)->getJson('/api/admin/users');

        $response->assertStatus(200);
    }

    #[Test]
    public function authorized_admin_can_create_user(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('admin');

        $response = $this->actingAs($admin)->postJson('/api/admin/users', [
            'name' => 'New User',
            'email' => 'newuser@test.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $response->assertStatus(201);
        $this->assertDatabaseHas('users', ['email' => 'newuser@test.com']);
    }

    #[Test]
    public function authorized_admin_can_update_user(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('admin');

        $targetUser = User::factory()->create();
        $targetUser->assignRole('user');

        $response = $this->actingAs($admin)->putJson("/api/admin/users/{$targetUser->id}", [
            'name' => 'Updated Name',
        ]);

        $response->assertStatus(200);
        $this->assertDatabaseHas('users', ['id' => $targetUser->id, 'name' => 'Updated Name']);
    }

    #[Test]
    public function authorized_admin_can_delete_user(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('admin');

        $targetUser = User::factory()->create();
        $targetUser->assignRole('user');

        $response = $this->actingAs($admin)->deleteJson("/api/admin/users/{$targetUser->id}");

        $response->assertStatus(200);
        $this->assertSoftDeleted('users', ['id' => $targetUser->id]);
    }
    
    #[Test]
    public function unauthorized_regular_user_cannot_list_users(): void
    {
        $regularUser = User::factory()->create();
        $regularUser->assignRole('user');

        $response = $this->actingAs($regularUser)->getJson('/api/admin/users');

        $response->assertStatus(403);
    }

    #[Test]
    public function unauthorized_regular_user_cannot_create_user(): void
    {
        $regularUser = User::factory()->create();
        $regularUser->assignRole('user');

        $response = $this->actingAs($regularUser)->postJson('/api/admin/users', [
            'name' => 'Hacker User',
            'email' => 'hacker@test.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $response->assertStatus(403);
        $this->assertDatabaseMissing('users', ['email' => 'hacker@test.com']);
    }

    #[Test]
    public function unauthorized_deletion_is_rejected(): void
    {
        $regularUser = User::factory()->create();
        $regularUser->assignRole('user');

        $targetUser = User::factory()->create();

        $response = $this->actingAs($regularUser)->deleteJson("/api/admin/users/{$targetUser->id}");

        $response->assertStatus(403);
        $this->assertDatabaseHas('users', ['id' => $targetUser->id]);
    }

    #[Test]
    public function admin_cannot_delete_themselves(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('admin');

        $response = $this->actingAs($admin)->deleteJson("/api/admin/users/{$admin->id}");

        $response->assertStatus(403);
        $this->assertDatabaseHas('users', ['id' => $admin->id]);
    }

    #[Test]
    public function unauthorized_user_cannot_change_role(): void
    {
        $regularUser = User::factory()->create();
        $regularUser->assignRole('user');

        $targetUser = User::factory()->create();
        $targetUser->assignRole('user');

        $response = $this->actingAs($regularUser)->putJson("/api/admin/users/{$regularUser->id}", [
            'role' => 'admin',
        ]);

        $response->assertStatus(403);
        $this->assertFalse($regularUser->fresh()->hasRole('admin'));
    }

    #[Test]
    public function invalid_role_is_rejected(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('admin');

        $response = $this->actingAs($admin)->postJson('/api/admin/users', [
            'name' => 'New User',
            'email' => 'newuser2@test.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'role' => 'super-hacker-role',
        ]);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors('role');
    }

    #[Test]
    public function guest_without_authentication_cannot_access_user_management(): void
    {
        $response = $this->getJson('/api/admin/users');

        $response->assertStatus(401);
    }
}
<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class RolesAndPermissionsSeeder extends Seeder
{
    public function run(): void
    {
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

        $permissions = [
            'view users',
            'create users',
            'edit users',
            'delete users',
            'manage roles',
            'view organizations',
            'create organizations',
            'edit organizations',
            'delete organizations',
            'manage organization members',
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate(['name' => $permission]);
        }


        $admin = Role::firstOrCreate(['name' => 'admin']);
        $moderator = Role::firstOrCreate(['name' => 'moderator']);
        $user = Role::firstOrCreate(['name' => 'user']);
        $guest = Role::firstOrCreate(['name' => 'guest']);

        $admin->givePermissionTo(Permission::all()); 

        $moderator->givePermissionTo([
            'view users',
            'edit users',
            'view organizations',
            'edit organizations',
            'manage organization members',
        ]);

        $user->givePermissionTo([
            'view organizations',
        ]);

        // guest nothing to give permission (manhtajch lih code)
    }
}
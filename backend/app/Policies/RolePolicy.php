<?php

namespace App\Policies;

use App\Models\User;
use Spatie\Permission\Models\Role;

class RolePolicy
{
    public function viewAny(User $authUser): bool
    {
        return $authUser->hasAnyRole(['admin', 'moderator']);
    }

    public function view(User $authUser, Role $role): bool
    {
        return $authUser->hasAnyRole(['admin', 'moderator']);
    }

    public function update(User $authUser, Role $role): bool
    {
        return $authUser->hasRole('admin') && $role->name !== 'admin';
    }
}
<?php

namespace App\Policies;

use App\Models\User;

class UserPolicy
{
    public function viewAny(User $authUser): bool
    {
        return $authUser->hasAnyRole(['admin', 'moderator']);
    }

    public function view(User $authUser, User $targetUser): bool
    {
        return $authUser->hasAnyRole(['admin', 'moderator'])
            || $authUser->id === $targetUser->id;
    }

    public function create(User $authUser): bool
    {
        return $authUser->hasRole('admin');
    }

    public function update(User $authUser, User $targetUser): bool
    {
        return $authUser->hasRole('admin')
            || $authUser->id === $targetUser->id;
    }

    public function changeRole(User $authUser, User $targetUser): bool
    {
        return $authUser->hasRole('admin') && $authUser->id !== $targetUser->id;
    }

    public function delete(User $authUser, User $targetUser): bool
    {
        return $authUser->hasRole('admin') && $authUser->id !== $targetUser->id;
    }
    
    public function ban(User $authUser, User $targetUser): bool
    {
        if ($authUser->id === $targetUser->id) {
            return false;
        }

        if ($targetUser->hasRole('admin')) {
            return false;
        }

        return $authUser->hasAnyRole(['admin', 'moderator']);
    }
}
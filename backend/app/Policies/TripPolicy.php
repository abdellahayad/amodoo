<?php

namespace App\Policies;

use App\Models\Trip;
use App\Models\TripMember;
use App\Models\User;

class TripPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasAnyRole(['admin', 'moderator']);
    }

    public function moderate(User $user, Trip $trip): bool
    {
        return $user->hasAnyRole(['admin', 'moderator']);
    }

    public function adminDelete(User $user, Trip $trip): bool
    {
        return $user->hasRole('admin');
    }
    public function view(User $user, Trip $trip): bool
    {
        return  $user->id ===  $trip->owner_id ||
            TripMember::where('trip_id', $trip->id)
                ->where('user_id', $user->id)
                ->where('status', 'accepted')
                ->exists();
    }

    public function update(User $user, Trip $trip): bool
    {
        return  $user->id ===  $trip->owner_id ||
            TripMember::where('trip_id', $trip->id)
                ->where('user_id', $user->id)
                ->where('role', 'editor')
                ->where('status', 'accepted')
                ->exists();
    }


    public function delete(User $user, Trip $trip): bool
    {
        return $user->id === $trip->owner_id;
    }

    public function invite(User $user, Trip $trip): bool
    {
        return $this->update($user, $trip);
    }

    public function manageMembers(User $user, Trip $trip): bool
    {
        return $user->id === $trip->owner_id;
    }
    
}

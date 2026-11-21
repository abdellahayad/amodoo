<?php

namespace App\Observers;

use App\Models\ChannelMembers;
use App\Models\Notifications;
use App\Models\User;

class ChannelMembersObserver
{
    public function created(ChannelMembers $trip): void
    {
    }

    public function updated(ChannelMembers $trip): void
    {
    }

    public function deleted(ChannelMembers $trip): void
    {
    }
}

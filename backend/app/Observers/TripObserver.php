<?php

namespace App\Observers;

use App\Models\Trip;
use App\Models\Notifications;
use App\Models\User;

class TripObserver
{
    public function created(Trip $trip): void
    {
    }

    public function updated(Trip $trip): void
    {
    }

    public function deleted(Trip $trip): void
    {
    }
}

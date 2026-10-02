<?php

namespace App\Listeners;

use App\Events\Register;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;


class NotifyThem implements ShouldQueue
{
    /* *
     * Create the event listener.
     */
    // public $delay = 10;
    public function __construct()
    {
        //
    }

    /**
     * Handle the event.
     */
    public function handle(Register $event): void
    {
        echo "hello";
    }
}

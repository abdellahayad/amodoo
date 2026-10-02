<?php

namespace App\Listeners;

use App\Events\SessionCompleted;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use \Illuminate\Support\Facades\DB;

class SessionLogs 
{
    /**
     * Create the event listener.
     */
    public function __construct()
    {
        //
    }

    /**
     * Handle the event.
     */
    public function handle(SessionCompleted $event): void
    {
        DB::insert("insert into session_completed (session, completed) VALUES (?, ?)", [$event->session, 1]);

    }
}

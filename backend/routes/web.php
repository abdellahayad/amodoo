<?php

use App\Events\SessionCompleted;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\SocialAuthController;
use \Illuminate\Support\Facades\DB;

Route::get('/', function () {
    // event(new SessionCompleted());
    $sessions = DB::table('session_completed')->get();
    return view("welcome", ["sessions" => $sessions, "post" => $_SERVER['REQUEST_METHOD'] === "POST"]);
});

Route::post('/', function () {
    // event(new SessionCompleted());
    DB::table('session_completed')->insert([
        "session" => $_POST["idea"],
        "completed" => true
        ]);
    $sessions = DB::table('session_completed')->get();

    event(new SessionCompleted( $_POST["idea"]));

    return view("welcome", ["sessions" => $sessions, "post" => $_SERVER['REQUEST_METHOD'] === "POST"]);
});



Route::get('/auth/{provider}/redirect', [SocialAuthController::class, 'redirect']);
Route::get('/auth/{provider}/callback', [SocialAuthController::class, 'callback']);

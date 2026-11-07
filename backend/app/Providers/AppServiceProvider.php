<?php

namespace App\Providers;

use App\Models\Channels;
use App\Models\User;
use App\Observers\ChannelObserver;
use App\Policies\UserPolicy;
use App\Policies\RolePolicy;
use App\Models\Trip;
use App\Policies\TripPolicy;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Gate;
use Spatie\Permission\Models\Role;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Gate::policy(User::class, UserPolicy::class);
        Gate::policy(Trip::class, TripPolicy::class);
        Gate::policy(Role::class, RolePolicy::class);
        Channels::observe(ChannelObserver::class);
    }
}

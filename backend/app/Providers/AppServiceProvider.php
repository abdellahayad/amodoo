<?php

namespace App\Providers;

use App\Models\Channels;
use App\Models\Friends;
use App\Models\ChannelMembers;
use App\Models\User;
use App\Observers\ChannelObserver;
use App\Observers\FriendsObserver;
use App\Observers\ChannelMembersObserver;
use App\Observers\TripObserver;
use App\Observers\TripMemberObserver;
use App\Observers\ItineraryObserver;
use App\Policies\UserPolicy;
use App\Policies\RolePolicy;
use App\Models\Trip;
use App\Models\ItineraryItem;
use App\Models\TripMember;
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
        // Channels::observe(ChannelObserver::class);
        Friends::observe(FriendsObserver::class);
        Trip::observe(TripObserver::class);
        TripMember::observe(TripMemberObserver::class);
        // ChannelMembers::observe(ChannelMembersObserver::class);
        ItineraryItem::observe(ItineraryObserver::class);
    }
}

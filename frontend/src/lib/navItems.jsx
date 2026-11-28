import { Bell, Compass, Users, Map, MessageCircle, User } from 'lucide-react';

export const items = [
    {to: '/discover', label: 'Discover', icon:Compass},
    {to: '/friends', label: 'friends', icon:Users},
    {to: '/trips', label: 'Trips', icon:Map},
    {to: '/alerts', label: 'Alerts', icon:Bell},
    {to: '/chats', label: 'Chats', icon:MessageCircle}
];

export const profileItem = {to: '/profile', label: 'Profile', icon: User};

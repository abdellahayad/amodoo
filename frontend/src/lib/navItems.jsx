import { Bell, Compass, Heart, Map, MessageCircle, User } from 'lucide-react';

export const items = [
    {to: '/discover', label: 'Discover', icon:Compass},
    {to: '/matches', label: 'Matches', icon:Heart},
    {to: '/trips', label: 'Trips', icon:Map},
    {to: '/chats', label: 'Chats', icon:MessageCircle},
    {to: '/alerts', label: 'Alerts', icon:Bell}
];

export const profileItem = {to: '/profile', label: 'Profile', icon: User};

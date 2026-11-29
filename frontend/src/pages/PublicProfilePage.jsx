import { useState, useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Loader2, AlertCircle, ArrowLeft } from 'lucide-react';
import { useAuth } from '../features/auth/AuthContext';


export default function PublicProfilePage() {
    const { id } = useParams();
    const { user } = useAuth();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    if (user && Number(id) === user.id) {
        return <Navigate to="/profile" replace />;
    }

    useEffect(() => {
        axios.get(`/api/users/${id}`, { withCredentials: true })
            .then(res => setProfile(res.data.user))
            .catch(err => setError(err.response?.data?.message || 'User not found.'))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <Loader2 size={32} className="text-primary animate-spin" />
            </div>
        );
    }

    if (error || !profile) {
        return (
            <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
                <div className="bg-card border border-border rounded-2xl p-6 text-center max-w-md w-full shadow-lg">
                    <AlertCircle size={32} className="text-destructive mx-auto mb-2" />
                    <p className="text-sm font-medium mb-4">{error}</p>
                    <Link to="/" className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl text-xs font-medium">
                        <ArrowLeft size={14} /> Back Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background pb-[3.5rem] md:pb-0">
            <div className="relative h-52 w-full bg-gradient-to-br from-primary via-primary/80 to-primary/60">
                <Link to={-1} className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-lg text-white bg-black/30 hover:bg-black/50 text-xs font-medium transition">
                    <ArrowLeft size={14} /> Back
                </Link>
            </div>

            <div className="max-w-2xl mx-auto px-4 sm:px-6">
                <div className="flex items-end mb-6 gap-4 -mt-10 relative z-10">
                    <div className="w-28 h-28 rounded-2xl ring-4 ring-background overflow-hidden bg-muted shadow-xl shrink-0">
                        <img referrerPolicy="no-referrer" src={profile.avatar_url} alt="avatar" className="w-full h-full object-cover" />
                    </div>

                    <div className="pb-2 min-w-0 flex-1">
                        <h2 className="text-2xl font-bold truncate">{profile.name}</h2>
                        <p className="text-sm text-muted-foreground truncate mt-0.5">@{profile.username}</p>
                    </div>

                </div>

                <div className="bg-card border border-border rounded-2xl p-6 mb-8 space-y-3 shadow-sm">
                    <h2 className="text-sm font-semibold mb-4">General information</h2>
                    
                    <div className="py-2 border-b border-border">
                        <p className="text-xs text-muted-foreground mb-0.5">Name</p>
                        <p className="text-sm">{profile.name}</p>
                    </div>
                    <div className="py-2 border-b border-border">
                        <p className="text-xs text-muted-foreground mb-0.5">Email</p>
                        <p className="text-sm">{profile.email}</p>
                    </div>
                    <div className="py-2 border-b border-border">
                        <p className="text-xs text-muted-foreground mb-0.5">Username</p>
                        <p className="text-sm">@{profile.username}</p>
                    </div>
                    <div className="py-2 border-b border-border">
                        <p className="text-xs text-muted-foreground mb-0.5">Bio</p>
                        <p className="text-sm">{profile.bio || 'No bio yet.'}</p>
                    </div>
                    <div className="py-2 border-b border-border">
                        <p className="text-xs text-muted-foreground mb-0.5">Country</p>
                        <p className="text-sm">{profile.country || 'Not specified.'}</p>
                    </div>
                    <div className="py-2">
                        <p className="text-xs text-muted-foreground mb-0.5">Gender</p>
                        <p className="text-sm">{profile.gender ? profile.gender.charAt(0).toUpperCase() + profile.gender.slice(1) : 'Not specified.'}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
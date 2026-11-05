import { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../features/auth/AuthContext';
import ChangePasswordForm from '../Forms/ChangePasswordForm';
import TwoFactorSetup from '../Forms/TwoFactorSetup';

function getCsrfToken() {
    const match = document.cookie.match(/XSRF-TOKEN=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : null;
}

export default function ProfilePage() {
    const { user, setUser, logout } = useAuth();
    const [editing, setEditing] = useState(false);
    const [name, setName] = useState(user?.name || '');
    const [bio, setBio] = useState(user?.bio || '');
    const [error, setError] = useState('');
    const [uploading, setUploading] = useState(false);
    const [tab, setTab] = useState('profile');
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState();
    const [isTwoFactorModelOpen, setIsTwoFactorModelOpen] = useState();


    if (!user)
        return <Navigate to="/login" replace />;

    async function handleSave(e) {
        e.preventDefault();
        setError('');


        try {
            await axios.get('/sanctum/csrf-cookie', {
                withCredentials: true,
            });

            const token = getCsrfToken();

            const res = await axios.put(
                '/api/profile',
                { name, bio },
                {
                    withCredentials: true,
                    headers: { 'X-XSRF-TOKEN': token },
                }
            );

            setUser(res.data.user);
            setEditing(false);
        } catch (err) {
            console.log('Error:', err);
            setError('Update failed.');
        }
    }

    async function handleAvatarChange(e) {
        const file = e.target.files[0];
        if (!file)
            return;

        setUploading(true);

        try {
            await axios.get('/sanctum/csrf-cookie', {
                withCredentials: true,
            });

            const token = getCsrfToken();

            const formData = new FormData();
            formData.append('avatar', file);

            const res = await axios.post(
                '/api/profile/avatar',
                formData,
                {
                    withCredentials: true,
                    headers: {
                        'X-XSRF-TOKEN': token,
                        'Content-Type': 'multipart/form-data',
                    },
                }
            );
            setUser(res.data.user);
        }
        catch (err) {
            console.log('Error:', err);
            setError('Avatar upload failed.');
        }
        finally {
            setUploading(false);
        }
    }

    return (

        <div className='max-w-3xl mx-auto p-6 space-y-6'>

            <div className='bg-card text-card-foreground p-6 rounded-xl flex items-center justify-between gap-4'>

                <div className='flex items-center gap-4'>

                    <label className='relative cursor-pointer group'>

                        <img
                            src={user.avatar_url}
                            alt="avatar"
                            referrerpolicy='no-referrer'
                            className='w-20 h-20 rounded-full object-cover border-2 border-primary'

                        />

                        <span className="absolute inset-0 bg-black/50 text-white text-xs flex justify-around items-center rounded-full opacity-0 group-hover:opacity-100 transition">
                            {uploading ? '...' : 'Change'}
                        </span>

                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleAvatarChange}
                            disabled={uploading}
                            className="hidden"
                        />

                    </label>

                    <div>
                        <h2 className='text-xl font-bold'>{user.name}</h2>
                        <p className='text-xs text-muted-foreground'>{user.email}</p>

                        {user.roles?.includes('admin') && (
                            <Link to="/admin"
                                className="inline-flex  mt-3 px-3 py-2 bg-primary text-primary-foreground rounded-lg text-xs">
                                Admin Dashboard
                            </Link>
                        )}
                    </div>

                </div>

                <button
                    onClick={logout}
                    className='px-3 py-1.5 bg-destructive/10 text-destructive hover:bg-destructive hover:text-white
                    text-xs font-semibold transition rounded-lg'
                >Log out</button>

            </div>

            <div className='flex border-b border-border gap-6 text-sm'>
                <button
                    onClick={() => setTab('profile')}
                    className={`pb-2 font-medium border-b-2 transition ${tab == 'profile'
                        ? 'border-primary text-primary'
                        : 'border-transparent text-muted-foreground'}`}
                >
                    Profile
                </button>
                <button
                    onClick={() => setTab('security')}
                    className={`pb-2 font-medium border-b-2 transition ${tab == 'security'
                        ? 'border-primary text-primary'
                        : 'border-transparent text-muted-foreground'}`}
                >
                    Security
                </button>
            </div>
            {tab == 'profile' && (
                <div className='bg-card text-card-foreground rounded-xl p-6 border border-border space-y-4'>

                    <div className='flex justify-between items-center'>
                        <h2 className='text-base font-semibold'>General information</h2>
                        {!editing && (
                            <button
                                onClick={() => setEditing(true)}
                                className='px-3 py-1.5 bg-primary rounded-lg text-primary-foreground text-xs font-medium'
                            >
                                Edit
                            </button>
                        )}
                    </div>


                    {editing ? (
                        <form onSubmit={handleSave} className='space-y-4'>
                            <div>
                                <label className='block text-xs text-muted-foreground mb-1'>Name</label>
                                <input
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Name"
                                    className='w-full p-2 bg-input border border-border rounded-lg text-sm '
                                />
                            </div>

                            <div>
                                <label className='block text-xs text-muted-foreground mb-1'>Bio</label>
                                <textarea
                                    value={bio}
                                    onChange={(e) => setBio(e.target.value)}
                                    placeholder="Bio"
                                    rows={3}
                                    className='w-full p-2 bg-input border border-border rounded-lg text-sm resize-none'
                                />
                            </div>

                            {error && <p className='text-sm text-destructive'>{error}</p>}

                            <div className='flex justify-end gap-2'>

                                <button
                                    type="button"
                                    onClick={() => setEditing(false)}
                                    className='px-3 bg-muted py-1.5 text-muted-foreground rounded-lg text-xs'
                                >Cancel</button>

                                <button
                                    type="submit"
                                    className='px-3 py-1.5 bg-primary rounded-lg text-primary-foreground text-xs font-medium'
                                >Save</button>
                            </div>

                        </form>

                    ) : (
                        <div className='p-3 bg-muted/40 border border-border text-sm rounded-lg'>
                            <p className='text-xs mb-1 text-muted-foreground'>Bio</p>
                            <p>{user.bio || 'No bio yet.'}</p>
                        </div>
                    )}

                </div>
            )}


            {tab == 'security' && (

                <div className='space-y-4'>

                    {!user.provider && (

                        <div className='bg-card border border-border rounded-lg p-6 text-card-foreground flex justify-between items-center'>

                            <div>
                                <h3 className='text-base font-semibold'>Password</h3>
                                <p className='text-xs text-muted-foreground'>Manage your account password</p>
                            </div>

                            <button
                                onClick={() => setIsPasswordModalOpen(true)}
                                className='px-3 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs font-medium hover:opacity-90 transition'
                            >
                                Change Password
                            </button>

                        </div>
                    )}

                    {isPasswordModalOpen && (
                        <div className='fixed  inset-0 h-screen flex items-center justify-center z-50 bg-black/60  p-4'>
                            <div className='bg-card text-card-foreground border border-border rounded-2xl p-6 w-full max-w-md relative shadow-2xl space-y-4'>

                                <button
                                    onClick={() => setIsPasswordModalOpen(false)}
                                    className='absolute top-4 right-4 w-8 h-8 bg-muted/80 hover:bg-muted text-muted-foreground 
                                    hover:text-foreground rounded-full flex items-center justify-center transition font-bold text-sm'
                                >
                                    ✕
                                </button>

                                <div className='text-center mb-6'>
                                    <h3 className='text-lg font-bold'>Change Password</h3>
                                    <p className='text-xs text-muted-foreground mt-0.5'>Update your account password securely</p>
                                </div>

                                <div className='pt-2'>
                                    <ChangePasswordForm onSuccess={() => setIsPasswordModalOpen(false)} />
                                </div>

                            </div>
                        </div>
                    )}

                    <div className='bg-card border border-border rounded-lg p-6 text-card-foreground flex justify-between items-center'>

                        <div>
                            <h3 className='text-base font-semibold'>Two-Factor Authentication</h3>
                            <p className='text-xs text-muted-foreground'>Manage your Two-Factor Authentication </p>
                        </div>

                        <button
                            onClick={() => setIsTwoFactorModelOpen(true)}
                            className='px-3 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs font-medium hover:opacity-90 transition'
                        >
                            Manage
                        </button>

                    </div>

                    {isTwoFactorModelOpen && (
                        <div className='fixed inset-0 flex items-center justify-center  z-50 bg-black/60 p-4'>

                            <div className='bg-card text-card-foreground border border-border rounded-2xl p-6 w-full max-w-md relative shadow-2xl space-y-4'>
                                <button
                                    onClick={() => setIsTwoFactorModelOpen(false)}
                                    className='absolute top-4 right-4 w-8 h-8 bg-muted/80 hover:bg-muted text-muted-foreground 
                                        hover:text-foreground rounded-full flex items-center justify-center transition font-bold text-sm'
                                >
                                    x
                                </button>

                                <div className='pt-2' >
                                    <TwoFactorSetup onSuccess={() => setIsTwoFactorModelOpen(false)}/>
                                </div>

                            </div>
                        </div>

                    )}


                </div>
            )}

        </div>
    );
}
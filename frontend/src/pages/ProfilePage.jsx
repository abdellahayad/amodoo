import { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../features/auth/AuthContext';
import ChangePasswordForm from '../Forms/ChangePasswordForm';
import TwoFactorSetup from '../Forms/TwoFactorSetup';
import { Camera, LogOut, Pencil, Lock, ShieldCheck, X, Loader2 } from 'lucide-react';
import countries from '../data/country-by-name.json'
import { AlertCircle } from 'lucide-react';

function getCsrfToken() {
    const match = document.cookie.match(/XSRF-TOKEN=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : null;
}

export default function ProfilePage() {
    const { user, setUser, logout } = useAuth();
    const [editing, setEditing] = useState(false);
    const [name, setName] = useState(user?.name || '');
    const [bio, setBio] = useState(user?.bio || '');
    const [country, setCountry] = useState(user?.county || '');
    const [gender, setGender] = useState(user?.gender || '');
    const [error, setError] = useState('');
    const [uploading, setUploading] = useState(false);
    const [tab, setTab] = useState('profile');
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState();
    const [isTwoFactorModelOpen, setIsTwoFactorModelOpen] = useState();
    const [avatarError, setAvatarError] = useState();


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
                { name, bio, country, gender },
                {
                    withCredentials: true,
                    headers: { 'X-XSRF-TOKEN': token },
                }
            );

            setUser(res.data.user);
            setEditing(false);
        } catch (err) {
            setError(err.response?.data?.message || 'Update failed.');
        }
    }

    async function handleAvatarChange(e) {
        const file = e.target.files[0];
        if (!file)
            return;
        const allowedTypes = [
            'image/jpeg',
            'image/png',
            'image/webp'
        ];

        if (!allowedTypes.includes(file.type)) {
            setAvatarError('Only JPEG, PNG, JPG and WEBP images are allowed.');
            e.target.value = '';
            setTimeout(() => setAvatarError(''), 2500);
            return;
        }

        if (file.size > 2048 * 1024) {
            setAvatarError('Image size must not exceed 2 MB.');
            e.target.value = '';
            setTimeout(() => setAvatarError(''), 2500);

            return;
        }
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
            setAvatarError(err.response?.data?.message || 'Avatar upload failed.');
            setTimeout(() => setAvatarError(''), 2500);
        }
        finally {
            setUploading(false);
        }
    }

    return (
        
        <div className='min-h-screen bg-background pb-[3.5rem] md:pb-0'>
           

            <div className='relative h-52 w-full bg-gradient-to-br from-primary via-primary/80 to-primary/60'>
                <button
                    onClick={logout}
                    className='absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-lg text-white
                               bg-destructive/70  hover:bg-destructive hover:text-white text-xs font-medium transition'
                >
                    
                    <LogOut size={13} />
                    Sign out
                </button>
                {user.roles?.includes('admin') && (
                    <Link to="/admin"
                    className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-lg text-white
                               bg-destructive/90  hover:bg-destructive hover:text-white text-xs font-medium transition">
                        Admin Dashboard
                    </Link>
                )}
            </div>

            <div className='max-w-2xl mx-auto px-4 sm:px-6'>

                <div className='flex items-end mb-6 gap-4 -mt-10'>

                    <label className='relative cursor-pointer group shrink-0'>

                        <div className='w-28 h-28 rounded-2xl ring-4 ring-background overflow-hidden bg-muted shadow-xl'>
                            <img
                                src={user.avatar_url}
                                alt="avatar"
                                referrerPolicy="no-referrer"
                                className='w-full h-full object-cover'

                            />
                        </div>


                        <div className="absolute inset-0 rounded-2xl bg-black/50 flex flex-col items-center justify-center gap-1
                                        opacity-0 group-hover:opacity-100 transition">
                            {uploading
                                ? <Loader2 size={20} className='text-white animate-spin' />
                                : <><Camera size={18} className='text-white' /><span className='text-white text-[10px] font-medium'>Change</span></>
                            }
                        </div>

                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleAvatarChange}
                            disabled={uploading}
                            className="hidden"
                        />
                    </label>

                    <div className='pb-2 min-w-0 flex-1'>
                        <h2 title={user.name} className=' text-2xl font-bold truncate'>{user.name}</h2>
                        <p title={user.email} className='text-sm text-muted-foreground truncate mt-0.5'>{user.email}</p>
                    </div>
                            
                </div>
                 {avatarError && (
                               <div className="mt-3 mb-3 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                                   <AlertCircle size={18} className="shrink-0" />
                                   <span>{avatarError}</span>
                               </div>
                           )}
                <div className='flex gap-1 p-1 bg-muted/50 rounded-xl mb-6 w-fit'>
                    <button
                        onClick={() => setTab('profile')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition
                            ${tab == 'profile'
                                ? 'bg-card text-foreground shadow-sm border border-border'
                                : 'text-muted-foreground hover:text-foreground'}`}
                    >
                        Profile
                    </button>
                    <button
                        onClick={() => setTab('security')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition
                            ${tab == 'security'
                                ? 'bg-card text-foreground shadow-sm border border-border'
                                : 'text-muted-foreground hover:text-foreground'}`}
                    >
                        Security
                    </button>
                </div>

                {tab == 'profile' && (
                    <div className='bg-card  border border-border rounded-2xl p-6 mb-8'>

                        <div className='flex items-center justify-between mb-4'>
                            <h2 className='text-sm font-semibold'>General information</h2>
                            {!editing && (
                                <button
                                    onClick={() => setEditing(true)}
                                    className='flex items-center gap-1.5 px-3 py-1.5 bg-muted hover:bg-muted/70 rounded-lg text-xs font-medium transition'

                                >
                                    < Pencil size={12} />Edit
                                </button>
                            )}
                        </div>


                        {editing ? (
                            <form onSubmit={handleSave} className='space-y-4'>
                                <div>
                                    <label className='block text-xs text-muted-foreground mb-1.5'>Name</label>
                                    <input
                                        value={name}
                                        type='text'
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Name"
                                        maxLength={25}
                                        minLength={2}
                                        required
                                        className='w-full p-2 bg-input border border-border rounded-lg text-sm transition'
                                    />
                                </div>

                                <div>
                                    <label className='block text-xs text-muted-foreground mb-1'>Bio</label>
                                    <textarea
                                        value={bio}
                                        onChange={(e) => setBio(e.target.value)}
                                        placeholder="Bio"
                                        maxLength={500}
                                        rows={3}
                                        className='w-full p-2 bg-input border border-border rounded-lg text-sm resize-none'
                                    />
                                </div>
                                <div>
                                    <label className='block text-xs text-muted-foreground mb-1'>Country</label>
                                    {/* <input
                                        value={country}
                                        onChange={(e) => setCountry(e.target.value)}
                                        placeholder="Country"
                                        maxLength={30}
                                        className='w-full p-2 bg-input border border-border rounded-lg text-sm'
                                    /> */}
                                    <select onChange={(e) => setCountry(e.target.value)}
                                        placeholder="Country"
                                        value={country}
                                        maxLength={30}
                                        className='w-full p-2 bg-input border border-border rounded-lg text-sm'
                                    >
                                        <option value="">Select your Country</option>
                                        {countries.map((c) => <option key={c.id} value={c.country} >{c.country}</option>)}
                                    </select>

                                </div>

                                <div>
                                    <label className="block text-xs text-muted-foreground mb-1.5">
                                        Gender
                                    </label>

                                    <select
                                        value={gender}
                                        onChange={(e) => setGender(e.target.value)}
                                        className="w-full p-2 bg-input border border-border rounded-lg text-sm"
                                    >
                                        <option value="">None</option>
                                        <option className='hover:bg-primary rounded-lg' value="male">Male</option>
                                        <option value="female">Female</option>
                                    </select>
                                </div>

                                <div className='min-h-5 my-1 text-center'>
                                    {error && <p className='text-sm text-destructive'>{error}</p>}
                                </div>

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
                            <div className='space-y-3'>
                                <div className='py-2 border-b border-border'>
                                    <p className='text-xs text-muted-foreground mb-0.5'>Name</p>
                                    <p className='text-sm'>{user.name}</p>
                                </div>
                                <div className='py-2 border-b border-border'>
                                    <p className='text-xs text-muted-foreground mb-0.5'>Username</p>
                                    <p className='text-sm'>@{user.username}</p>
                                </div>
                                <div className='py-2 border-b border-border'>
                                    <p className='text-xs text-muted-foreground mb-0.5'>Email</p>
                                    <p className='text-sm'>{user.email}</p>
                                </div>
                                <div className='py-2'>
                                    <p className='text-xs text-muted-foreground mb-0.5'>Bio</p>
                                    <p className='text-sm'>{user.bio || 'No bio yet.'}</p>
                                </div>
                                <div className='py-2'>
                                    <p className='text-xs text-muted-foreground mb-0.5'>Country</p>
                                    <p className='text-sm'>{user.country || 'No country yet.'}</p>
                                </div>
                                <div className="py-2">
                                    <p className="text-xs text-muted-foreground mb-0.5">
                                        Gender
                                    </p>
                                    <p className="text-sm">
                                        {user.gender
                                            ? user.gender.charAt(0).toUpperCase() + user.gender.slice(1)
                                            : 'Not specified.'}
                                    </p>
                                </div>
                            </div>
                        )}

                    </div>
                )}


                {tab == 'security' && (

                    <div className='space-y-4 mb-8'>

                        {user.has_password && (

                            <div className='bg-card border border-border rounded-2xl p-5  flex items-center justify-between '>

                                <div className='flex items-center gap-3'>
                                    <div className='w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center'>
                                        <Lock size={16} className='text-primary' />
                                    </div>
                                    <div>
                                        <p className='text-sm font-semibold'>Password</p>
                                        <p className='text-xs text-muted-foreground'>Update your login password</p>
                                    </div>
                                </div>

                                <button
                                    onClick={() => setIsPasswordModalOpen(true)}
                                    className='px-3 py-1.5 bg-primary/20 text-primary hover:bg-primary hover:text-primary-foreground rounded-lg text-xs font-medium transition'
                                >
                                    Change
                                </button>

                            </div>
                        )}


                        <div className='bg-card border border-border rounded-2xl p-5 flex justify-between items-center'>

                            <div className='flex items-center gap-3'>
                                <div className='w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center'>
                                    <ShieldCheck size={16} className='text-primary' />
                                </div>
                                <div>
                                    <p className='text-sm font-semibold'>Two-Factor Authentication</p>
                                    <p className='text-xs text-muted-foreground'>Add a second layer of protection</p>
                                </div>
                            </div>

                            <button
                                onClick={() => setIsTwoFactorModelOpen(true)}
                                className='px-3 py-1.5 bg-primary/20 text-primary hover:bg-primary hover:text-primary-foreground rounded-lg text-xs font-medium transition'
                            >
                                Manage
                            </button>

                        </div>

                    </div>
                )}
            </div>

            {isPasswordModalOpen && (
                <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4'>
                    <div className='bg-card text-card-foreground border border-border rounded-2xl w-full max-w-md shadow-2xl'>

                        <div className='flex items-center justify-between px-6 py-4 border-b border-border'>
                            <div className='flex items-center gap-2'>
                                <Lock size={15} className='text-primary' />
                                <h3 className='text-sm font-semibold'>Change Password</h3>
                            </div>
                            <button
                                onClick={() => setIsPasswordModalOpen(false)}
                                className='w-7 h-7 flex items-center justify-center rounded-lg bg-muted hover:bg-muted/70 text-muted-foreground transition'
                            >
                                <X size={14} />
                            </button>
                        </div>

                        <div className='px-6 py-5'>
                            <ChangePasswordForm onSuccess={() => setIsPasswordModalOpen(false)} />
                        </div>

                    </div>
                </div>
            )}

            {isTwoFactorModelOpen && (
                <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4'>
                    <div className='bg-card text-card-foreground border border-border rounded-2xl w-full max-w-md shadow-2xl'>

                        <div className='flex items-center justify-between px-6 py-4 border-b border-border'>
                            <div className='flex items-center gap-2'>
                                <ShieldCheck size={15} className='text-primary' />
                                <h3 className='text-sm font-semibold'>Two-Factor Authentication</h3>
                            </div>
                            <button
                                onClick={() => setIsTwoFactorModelOpen(false)}
                                className='w-7 h-7 flex items-center justify-center rounded-lg bg-muted hover:bg-muted/70 text-muted-foreground transition'
                            >
                                <X size={14} />
                            </button>
                        </div>

                        <div className='px-6 py-5'>
                            <TwoFactorSetup onSuccess={() => setIsTwoFactorModelOpen(false)} />
                        </div>

                    </div>
                </div>
            )}

        </div>
    );
}   
import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../features/auth/AuthContext';
import ChangePasswordForm from '../Forms/ChangePasswordForm';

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

    if (!user)
        return <Navigate to="/login" replace />;

    async function handleSave(e) {
        e.preventDefault();
        setError('');

        try {
            await axios.get('http://localhost:8000/sanctum/csrf-cookie', {
                withCredentials: true,
            });

            const token = getCsrfToken();

            const res = await axios.put(
                'http://localhost:8000/api/profile',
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
            await axios.get('http://localhost:8000/sanctum/csrf-cookie', {
                withCredentials: true,
            });

            const token = getCsrfToken();

            const formData = new FormData();
            formData.append('avatar', file);

            const res = await axios.post(
                'http://localhost:8000/api/profile/avatar',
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
    function getAvatarUrl(avatar) {
        if (!avatar) {
            return 'http://localhost:8000/storage/avatars/default.jpg';
        }

        if (avatar.startsWith('https://')) {
            return avatar;
        }
        return `http://localhost:8000/storage/${avatar}`;
    }
    return (
        <div>
            <img
                src={getAvatarUrl(user.avatar)}
                alt="avatar"
                width={100}
                height={100}
                style={{ borderRadius: '50%', objectFit: 'cover' }}
            />

            <div>
                <label>
                    {uploading ? 'Uploading...' : 'Change avatar'}
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarChange}
                        disabled={uploading}
                        style={{ display: 'block' }}
                    />
                </label>
            </div>

            {editing ? (
                <form onSubmit={handleSave}>
                    <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
                    <textarea value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Bio" />
                    {error && <p style={{ color: 'red' }}>{error}</p>}
                    <button type="submit">Save</button>
                    <button type="button" onClick={() => setEditing(false)}>Cancel</button>
                </form>
            ) : (
                <>
                    <h2>{user.name}</h2>
                    <p>{user.email}</p>
                    <p>{user.bio || 'No bio yet.'}</p>
                    <button onClick={() => setEditing(true)}>Edit profile</button>
                </>
            )}

           {!user.provider && <ChangePasswordForm />}
            <button onClick={logout}>Log out</button>
        </div>
    );
}
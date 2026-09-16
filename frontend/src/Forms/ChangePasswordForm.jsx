import axios from "axios";
import { useState } from "react";



function getCsrfToken() {
    const match = document.cookie.match(/XSRF-TOKEN=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : null;
}

export default function ChangePasswordForm() {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');


    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {

            await axios.get('http://localhost:8000/sanctum/csrf-cookie', { withCredentials: true, });

            const token = getCsrfToken();

            await axios.put('http://localhost:8000/api/profile/password',
                {
                    current_password: currentPassword,
                    password: newPassword,
                    password_confirmation: confirmPassword,
                },
                {
                    withCredentials: true,
                    headers: { 'X-XSRF-TOKEN': token },
                });

            setSuccess('Password updated successfully.');
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');

        } catch (err) {
            const message =
                err.response?.data?.message ||
                Object.values(err.response?.data?.errors || {})[0]?.[0] ||
                'Update failed.';
            setError(message);
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h3>Change Password</h3>

            <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Current password"
            />
            <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="New password"
            />
            <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
            />

            {error && <p style={{ color: 'red' }}>{error}</p>}
            {success && <p style={{ color: 'green' }}>{success}</p>}

            <button type="submit">Update Password</button>
        </form>
    );
}
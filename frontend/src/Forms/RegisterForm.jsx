import { useState } from 'react';
import axios from 'axios';

function getCsrfToken() {
    const match = document.cookie.match(/XSRF-TOKEN=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : null;
}

export default function RegisterForm({ onRegisterSuccess }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    const [error, setError] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');

        try {
            await axios.get('/sanctum/csrf-cookie', {
                withCredentials: true,
            });

            const token = getCsrfToken();

            const res = await axios.post(
                '/api/register',
                {
                    name,
                    email,
                    password,
                    password_confirmation: passwordConfirmation,
                },
                {
                    withCredentials: true,
                    headers: { 'X-XSRF-TOKEN': token },
                }
            );

            onRegisterSuccess(res.data.user);
        } catch (err) {
            console.log('Error:', err);
            setError('Registration failed. Check your details.');
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
            />
            <br />
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
            />
            <br />
            <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
            />
            <br />
            <input
                type="password"
                value={passwordConfirmation}
                onChange={(e) => setPasswordConfirmation(e.target.value)}
                placeholder="Confirm password"
            />
            <br />
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <button type="submit">Sign up</button>
        </form>
    );
}
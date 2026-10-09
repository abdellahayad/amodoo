import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../features/auth/AuthContext';
import { QRCodeSVG } from 'qrcode.react';

function getCsrfToken() {
    const match = document.cookie.match(/XSRF-TOKEN=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : null;
}

export default function TwoFactorSetup() {
    const { user, setUser } = useAuth();
    const [qrCodeUrl, setQrCodeUrl] = useState(null);
    const [secret, setSecret] = useState('');
    const [code, setCode] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    async function handleStartSetup() {
        setError('');
        setSuccess('');

        try {
            await axios.get('/sanctum/csrf-cookie', { withCredentials: true });
            const token = getCsrfToken();

            const res = await axios.post(
                '/api/2fa/setup',
                {},
                { withCredentials: true, headers: { 'X-XSRF-TOKEN': token } }
            );

            setQrCodeUrl(res.data.qr_code_url);
            setSecret(res.data.secret || '');
        } catch (err) {
            setError('Could not start 2FA setup.');
        }
    }

    async function handleConfirm(e) {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            const token = getCsrfToken();

            await axios.post(
                '/api/2fa/confirm',
                { code },
                { withCredentials: true, headers: { 'X-XSRF-TOKEN': token } }
            );

            setSuccess('2FA has been enabled.');
            setQrCodeUrl(null);
            setSecret('');
            setCode('');
            setUser({ ...user, two_factor_confirmed_at: new Date().toISOString() });
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid code.');
        }
    }

    async function handleDisable() {
        setError('');
        setSuccess('');

        try {
            await axios.get('/sanctum/csrf-cookie', { withCredentials: true });
            const token = getCsrfToken();

            await axios.post(
                '/api/2fa/disable',
                {},
                { withCredentials: true, headers: { 'X-XSRF-TOKEN': token } }
            );

            setUser({ ...user, two_factor_confirmed_at: null });
            setSuccess('2FA has been disabled.');
        } catch (err) {
            setError('Could not disable 2FA.');
        }
    }

    function handleCancelSetup() {
        setQrCodeUrl(null);
        setSuccess('');
        setSecret('');
        setCode('');
        setError('');
    }

    const isTwoFactorEnabled = Boolean(user?.two_factor_confirmed_at);

    if (isTwoFactorEnabled) {
        return (
            <div>
                <h3>Two-Factor Authentication</h3>
                <p>2FA is currently enabled on your account.</p>
                <button onClick={handleDisable}>Disable 2FA</button>
                {error ? (<p
                    className='text-red-600 text-sm'
                    >{error}
                </p>) : null}
            </div>
        )
    }

    if (qrCodeUrl) {
        return (
            <div>
                <h3>Scan this QR code</h3>
                <div className="bg-white p-2.5 inline-block rounded-lg shadow-sm">
                    <QRCodeSVG
                        value={qrCodeUrl}
                        size={200}
                        level="M"
                    />
                </div>
                {secret && <p>Or enter key manually: {secret}</p>}
                <form onSubmit={handleConfirm}>
                    <input
                        type="text"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="Enter 6-digit code"
                        maxLength={6}
                        required
                    />
                    {error ? (<p
                        className='text-red-600 text-sm'
                        >{error}
                    </p>) : null}
                    <br />
                    <button type="submit">Confirm</button>
                    <button type="button" onClick={handleCancelSetup}>Cancel</button>
                </form>
            </div>
        );
    }

    return (
        <div>
            <h3>Two-Factor Authentication</h3>
            <p>2FA is currently disabled.</p>
            <button onClick={handleStartSetup}>Enable 2FA</button>
            {success && <p style={{ color: 'green' }}>{success}</p>}
            {error ? (<p
                className='text-red-600 text-sm'
                >{error}
            </p>) : null}
        </div>
    );
}


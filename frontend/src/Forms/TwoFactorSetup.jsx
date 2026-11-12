import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../features/auth/AuthContext';
import { QRCodeSVG } from 'qrcode.react';
import { ShieldCheck, ShieldAlert, Loader2 } from 'lucide-react';

function getCsrfToken() {
    const match = document.cookie.match(/XSRF-TOKEN=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : null;
}

export default function TwoFactorSetup({ onSuccess }) {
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
            setTimeout(() => { if (onSuccess) onSuccess; }, 1000)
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
            setTimeout(() => { if (onSuccess) onSuccess; }, 1000)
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
            <div className='space-y-4 text-center py-2 '>

                {/* <div className='text-primary w-12 h-12 flex items-center justify-center mx-auto bg-primary/10 rounded-full' >
                    <ShieldCheck className='w-6 h-6' />
                </div> */}

                <div>
                    <h3 className='text-lg font-bold text-card-foreground '>Two-Factor Authentication Active</h3>
                    <p className='text-xs text-muted-foreground mt-1'>Your account is protected with an authenticator ap</p>
                </div>

                <div className='min-h-5 my-1'>
                    {error ? (<p className='text-destructive text-sm'>{error} </p>) : null}
                    {success ? (<p className='text-emerald-600 text-sm font-meduim'>{success} </p>) : null}
                </div>

                <button
                    onClick={handleDisable}
                    className='w-full px-4 py-2.5 bg-destructive/10 hover:bg-destructive text-destructive hover:text-white text-xs rounded-lg transition gap-2'
                >Disable 2FA</button>

            </div>
        )
    }

    if (qrCodeUrl) {
        return (
            <div className='space-y-4'>
                <div className='text-center'>
                    <h3 className='text-lg font-bold text-card-foreground'>Scan QR code</h3>
                    <p className='text-xs text-muted-foreground mt-0.5'>Scan this QR code with Google Authenticator or Authy</p>

                </div>

                <div className='flex justify-center'>
                    <div className="bg-white p-3 inline-block  border border-border shadow-sm">
                        <QRCodeSVG
                            value={qrCodeUrl}
                            size={180}
                            level="M"
                        />
                    </div>
                </div>

                {secret && <p>Or enter key manually: {secret}</p>}

                <form onSubmit={handleConfirm} className='space-y-3'>

                    <input
                        type="text"
                        inputMode='numeric'
                        maxLength={6}
                        minLength={6}
                        pattern='[0-9]{6}'
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="Enter 6-digit code"
                        required
                        className='w-full border border-slate-200 rounded-lg text-center px-4 py-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-primary transition-all font-mono tracking-[0.5em]'

                    />

                    <div className='min-h-5 my-1 text-center'>
                        {error ? (<p className='text-destructive text-sm' >{error}</p>) : null}
                        {success ? (<p className='text-emerald-600 text-sm font-meduim' >{success}</p>) : null}
                    </div>

                    <div className='flex gap-2 pt-1'>
                        <button
                            type="button"
                            onClick={handleCancelSetup}
                            className='w-1/2 px-3 py-2.5 bg-muted text-muted-foreground hover:bg-muted/80 text-xs font-medium rounded-lg transition'
                        >Cancel</button>

                        <button
                            type="submit"
                            className='w-1/2 px-3 py-2.5  bg-primary hover:bg-primary/80 text-xs rounded-lg font-medium transition text-white'
                        >Confirm</button>

                    </div>

                </form>

            </div>
        );
    }

    return (
        <div className='space-y-4 text-center py-2'>

            {/* <div className='flex items-center justify-center w-12 h-12 text-primary bg-primary/10 rounded-full mx-auto'>
                <ShieldAlert className='w-6 h-6' />
            </div> */}

            <div className='min-h-5 my-1 text-center'>
                <h3 className='text-lg font-bold text-card-foreground'>Two-Factor Authentication</h3>
                <p className='text-xs text-muted-foreground mt-0.5'>Add extra security to your account using google authenticator</p>
            </div>

            <div className='min-h-5 my-1 '>
                {error ? (<p className='text-destructive text-sm' >{error} </p>) : null}
                {success && <p className='text-emerald-600 text-sm font-meduim'>{success}</p>}
            </div>

            <button
                onClick={handleStartSetup}
                className='w-full bg-primary px-3 py-2.5 rounded-lg hover:bg-primary/80 transition font-semibold text-xs gap-2 text-primary-foregound text-white'
            >Enable 2FA</button>

        </div>
    );
}


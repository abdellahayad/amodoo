import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../features/auth/AuthContext';
import { QRCodeSVG } from 'qrcode.react';
import { ShieldCheck, ShieldAlert, Loader2 } from 'lucide-react';
import { toast } from "react-toastify";


function getCsrfToken() {
    const match = document.cookie.match(/XSRF-TOKEN=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : null;
}

export default function TwoFactorSetup({ onSuccess }) {
    const { user, setUser } = useAuth();
    const [qrCodeUrl, setQrCodeUrl] = useState(null);
    const [code, setCode] = useState('');
    const [showDisableForm, setShowDisableForm] = useState(false);

    async function handleStartSetup() {


        try {
            await axios.get('/sanctum/csrf-cookie', { withCredentials: true });
            const token = getCsrfToken();

            const res = await axios.post(
                '/api/2fa/setup',
                {},
                { withCredentials: true, headers: { 'X-XSRF-TOKEN': token } }
            );

            setQrCodeUrl(res.data.qr_code_url);
        } catch (err) {
            toast.error('Could not start 2FA setup.');
        }
    }

    async function handleConfirm(e) {
        e.preventDefault();


        try {
            const token = getCsrfToken();

            await axios.post(
                '/api/2fa/confirm',
                { code },
                { withCredentials: true, headers: { 'X-XSRF-TOKEN': token } }
            );

            toast.success('2FA has been enabled.');
            setQrCodeUrl(null);
            setCode('');
            setUser({ ...user, two_factor_confirmed_at: new Date().toISOString() });
        } catch (err) {
            toast.error(err.response?.data?.message || 'Invalid code.');
        }
    }

    async function handleDisable(e) {
        e.preventDefault();

        try {
            await axios.get('/sanctum/csrf-cookie', { withCredentials: true });
            const token = getCsrfToken();

            await axios.post(
                '/api/2fa/disable',
                { code },
                { withCredentials: true, headers: { 'X-XSRF-TOKEN': token } }
            );

            setUser({ ...user, two_factor_confirmed_at: null });
            setCode('');
            setShowDisableForm(false);
            toast.success('2FA has been disabled.');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Could not disable 2FA.');
        }
    }

    function handleCancelSetup() {
        setQrCodeUrl(null);
        setCode('');

    }

    const isTwoFactorEnabled = Boolean(user?.two_factor_confirmed_at);

    if (isTwoFactorEnabled) {
        return (
            <div className='space-y-4 text-center py-2'>
                <div>
                    <h3 className='text-lg font-bold text-card-foreground'>Two-Factor Authentication Active</h3>
                    <p className='text-xs text-muted-foreground mt-1'>Your account is protected with an authenticator app</p>
                </div>

                {showDisableForm ? (
                    <form onSubmit={handleDisable} className='space-y-3'>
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
                            className='w-full border border-slate-200 rounded-lg text-center px-4 py-3 text-slate-700 focus:outline-none focus:border-primary font-mono tracking-[0.5em]'
                        />
                        <div className='flex gap-2'>
                            <button
                                type="button"
                                onClick={() => { setShowDisableForm(false); setCode(''); }}
                                className='w-1/2 px-3 py-2.5 bg-muted text-muted-foreground text-xs rounded-lg'
                            >Cancel</button>
                            <button
                                type="submit"
                                className='w-1/2 px-3 py-2.5 bg-destructive text-white text-xs rounded-lg'
                            >Confirm disable</button>
                        </div>
                    </form>
                ) : (
                    <button
                        onClick={() => setShowDisableForm(true)}
                        className='w-full px-4 py-2.5 bg-destructive/10 hover:bg-destructive text-destructive hover:text-white text-xs rounded-lg transition'
                    >Disable 2FA</button>
                )}
            </div>
        );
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
            <div className='min-h-5 my-1 text-center'>
                <h3 className='text-lg font-bold text-card-foreground'>Two-Factor Authentication</h3>
                <p className='text-xs text-muted-foreground mt-0.5 mb-4'>Add extra security to your account using google authenticator</p>
            </div>



            <button
                onClick={handleStartSetup}
                className='w-full bg-primary px-3 py-2.5 rounded-lg hover:bg-primary/80 transition font-semibold text-xs gap-2 text-primary-foregound text-white'
            >Enable 2FA</button>

        </div>
    );
}


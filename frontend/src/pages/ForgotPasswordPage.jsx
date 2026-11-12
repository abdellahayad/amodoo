import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Mail, KeyRound, Lock, ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function ForgotPasswordPage() {

    const navigate = useNavigate();
    const [step, setStep] = useState('email');

    const [email, setEmail] = useState('');
    const [code, setCode] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleSendCode(e) {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await axios.post('/api/forgot-password', { email });
            setStep('code');
        }
        catch (err) {
            setError(err.response?.data?.message || 'Something went wrong.');
        }
        finally {
            setLoading(false);
        }
    }
    async function handleVerifyCode(e) {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await axios.post('/api/verify-reset-code', { email, code });
            setStep('verify');
        }
        catch (err) {
            setError(err.response?.data?.message || 'Invalid Code.');
        }
        finally {
            setLoading(false);
        }
    }

    async function handleResetPassword(e) {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await axios.post('/api/reset-password', {
                email, code, password
                , password_confirmation: passwordConfirmation
            });
            setStep('done');
            setTimeout(() => navigate('/login'), 2000)
        }
        catch (err) {
            const message = err.response?.data?.message
                || Object.values(err.response?.data?.errors || {})[0]?.[0]
                || 'Something went wrong.'
            setError(message)
        }
        finally {
            setLoading(false);
        }
    }



    return (
        <div className='min-h-screen bg-gradient-to-br from-sky-50 
        to-sky-100 flex items-center justify-center  px-4'>

            <div className='w-full max-w-md bg-white shadow-xl rounded-2xl p-8'>

                {step === 'done' && (
                    <div className="text-center py-6">
                        <CheckCircle2 className="w-16 h-16 text-[#19B69F] mx-auto mb-4 animate-bounce" />
                        <h2 className="text-2xl font-bold text-slate-800 mb-2">Password Reset!</h2>
                        <p className="text-slate-500 text-sm">Redirecting you to login page...</p>
                    </div>
                )}

                {step === 'verify' &&
                    (
                        <div>
                            <div className='mb-6 text-center'>
                                <div className='w-12 h-12 bg-sky-100 text-[#19B69F] rounded-full flex items-center justify-center mx-auto mb-3'>
                                    <Lock className='w-6 h-6' />
                                </div>
                                <h2 className='text-2xl font-bold text-slate-800'>Set new password</h2>
                                <p className="text-slate-500 text-sm mt-1">Your new password must be at least 12 characters.</p>
                            </div>
                            <form onSubmit={handleResetPassword} className='flex flex-col gap-3'>
                                <input
                                    type="password"
                                    value={password}
                                    required
                                    minLength={12}
                                    pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^a-zA-Z0-9]).{12,}"
                                    title="At least 12 characters, including uppercase, lowercase, a number, and a symbol."
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder='***********'
                                    className='w-full border border-slate-200 rounded-lg px-4 py-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-[#19B69F] transition-all'

                                />
                                <input
                                    type="password"
                                    value={passwordConfirmation}
                                    required
                                    onChange={(e) => setPasswordConfirmation(e.target.value)}
                                    placeholder='***********'
                                    className='w-full border border-slate-200 rounded-lg px-4 py-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-[#19B69F] transition-all '

                                />
                                <div className="min-h-5 my-1">
                                    {error ? <p className="text-red-600 text-sm text-center">{error}</p> : null}
                                </div>
                                <button type='submit' disabled={loading}
                                    className='w-full bg-[#19B69F]  hover:bg-[#149582] text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50 mt-2'>

                                    {loading ? 'Saving...' : 'reset password.'}
                                </button>
                            </form>
                        </div>
                    )}

                {step === 'code' && (
                    <div>

                        <div className='mb-6 text-center'>
                            <div className='w-12 h-12 bg-sky-100 text-[#19B69F] rounded-full flex items-center justify-center mx-auto mb-3'>
                                <KeyRound className='w-6 h-6' />
                            </div>
                            <h2 className='text-2xl font-bold text-slate-800'>Enter the code</h2>
                            <p className="text-slate-500 text-sm mt-1">we sent a 6-digit code to {email}</p>
                        </div>

                        <form onSubmit={handleVerifyCode} className='flex flex-col '>
                            <input
                                type='text'
                                value={code}
                                onChange={(e) => setCode(e.target.value)}
                                maxLength={6}
                                minLength={6}
                                inputMode='numeric'
                                pattern='[0-9]{6}'
                                placeholder='123456'
                                required
                                className='w-full border text-center border-slate-200 rounded-lg px-4 py-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-[#19B69F] transition-all font-mono tracking-[0.5em]'

                            />
                            <div className="min-h-5 my-1">
                                {error ? <p className="text-red-600 text-sm text-center">{error}</p> : null}
                            </div>

                            <button type='submit' disabled={loading}
                                className='w-full bg-[#19B69F]  hover:bg-[#149582] text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50 mt-2'>

                                {loading ? 'verifying...' : 'verify code.'}

                            </button>
                        </form>
                    </div>
                )}

                {step === 'email' && (
                    <div>
                        <div className='mb-6 text-center'>
                            <div className='w-12 h-12 bg-sky-100 text-[#19B69F] rounded-full flex items-center justify-center mx-auto mb-3'>
                                <Mail className='w-6 h-6' />
                            </div>
                            <h2 className='text-2xl font-bold text-slate-800'>Forgot password?</h2>
                            <p className="text-slate-500 text-sm mt-1">No worries, we'll send you reset instructions.</p>
                        </div>

                        <form onSubmit={handleSendCode} className='flex flex-col'>
                            <div className='relative mb-2'>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder='Email'
                                    required
                                    className='w-full border border-slate-200 rounded-lg px-4 py-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-[#19B69F] transition-all'
                                />
                            </div>

                            <div className='min-h-5 my-1'>
                                {error && <p className='text-red-600 text-sm text-center' style={{ color: 'red' }}>{error}</p>}
                            </div>

                            <button type='submit' disabled={loading}
                                className='w-full bg-[#19B69F]  hover:bg-[#149582] text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50 mt-2'>
                                {loading ? 'Sending...' : 'Send code'}
                            </button>
                        </form>

                    </div>
                )}

                {step !== 'done' && (
                    <div className='mt-6 text-center'>
                        <Link
                            to='/login'
                            className='inline-flex items-center gap-2 text-sm text-slate-500 hover:text-[#19B69F] transition-colors'
                        >
                            <ArrowLeft className='w-4 h-4' />
                            Back to login
                        </Link>
                    </div>
                )}

            </div>
        </div>
    )

}
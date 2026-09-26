import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';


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
        <div className='min-h-screen bg-gradient-to-br from-sky50 
        to-sky-100 flex justify-center items-center px-4'>

            <div className='w-full max-w-md bg-white shadow-xl rounded-2xl'>

                {step === 'done' && (
                    <p>Password reset! Redirecting to login...</p>
                )}

                {step === 'verify' &&
                    (
                        <div>
                            <h2>set a new password</h2>
                            <form onSubmit={handleResetPassword}>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder='***********'
                                />
                                <input
                                    type="password"
                                    value={passwordConfirmation}
                                    onChange={(e) => setPasswordConfirmation(e.target.value)}
                                    placeholder='***********'
                                />
                                {error && <p style={{ color: 'red' }}>{error}</p>}
                                <button type='submit' disabled={loading}>
                                    {loading ? 'Saving...' : 'reset password.'}
                                </button>
                            </form>
                        </div>
                    )}

                {step === 'code' && (
                    <div>
                        <h2>Enter the code</h2>
                        <p>we sent a 6-digit code to {email}</p>
                        <form onSubmit={handleVerifyCode}>
                            <input
                                value={code}
                                onChange={(e) => setCode(e.target.value)}
                                maxLength={6}
                                placeholder='123456'
                            />
                            {error && <p style={{ color: 'red' }}>{error}</p>}
                            <button type='submit' disabled={loading}>
                                {loading ? 'verifying...' : 'verify code.'}
                            </button>
                        </form>
                    </div>
                )}

                {step === 'email' && (
                    <div>
                        
                        <div>

                            <div>
                                <mail className='w-6 h-6'/>
                            </div>
                            <h2>Forgot password?</h2>
                        </div>

                        <form onSubmit={handleSendCode}>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder='Email'
                            />
                            {error && <p style={{ color: 'red' }}>{error}</p>}
                            <button type='submit' disabled={loading}>
                                {loading ? 'Sending...' : 'Send code.'}
                            </button>
                        </form>

                    </div>
                )}

            </div>
        </div>
    )

}
import { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { toast } from "react-toastify";

function getCsrfToken() {
    const match = document.cookie.match(/XSRF-TOKEN=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : null;
}

export default function RegisterForm({ onRegisterSuccess }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [Loading, setLoading] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        if (Loading) return ;

        if (passwordConfirmation !== password)
        {
            toast.error('The password field confirmation does not match.');
            return;
        }
        setLoading(true);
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
            toast.success("Registration successful!");
        } catch (err) {

            if (err.response && err.response.status === 422) {
                const validationErrors = err.response.data.errors;

                const firstErrorKey = Object.keys(validationErrors)[0];
                const firstErrorMessage = validationErrors[firstErrorKey][0];

                toast.error(firstErrorMessage);
            } else {
                toast.error('Registration failed. Check your details.');
            }
        }finally{
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-sky-50 to-sky-100 relative">

            <div className="flex items-center justify-center min-h-screen px-4">

                <div className='w-full max-w-md bg-white shadow-xl p-10 rounded-lg'>

                    <div className="flex items-center justify-between  mb-6">
                        <h1 className='text-2xl font-bold text-slate-800'>Sign up</h1>
                        <Link to="/login" className='text-[#19B69F] hover:underline 
                            text-sm font-medium transition-colors'>
                            I have an account
                        </Link>
                    </div>

                    <button type='button' onClick={() => window.location.href = '/auth/google/redirect'}
                        className='w-full flex items-center gap-3 border border-slate-200
                        rounded-lg px-4 py-3 mb-3 text-slate-600
                        hover:bg-slate-50 transition-colors font-medium'
                    >
                        <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt=""
                            className='w-5 h-5' />
                        Sign up with google
                    </button>

                    <div className='flex items-center gap-3 my-6'>
                        <div className='flex-1 h-px bg-slate-200' />
                        <span className='text-slate-400 text-sm'>or</span>
                        <div className='flex-1 h-px bg-slate-200' />
                    </div>

                    <form onSubmit={handleSubmit} className='flex flex-col gap-3 my-6'>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                            placeholder="Name"
                            required
                            className='w-full border border-slate-200 rounded-lg px-4 py-3
                            text-slate-700 placeholder-slate-400 focus:outline-none
                            focus:border-[#19B69F]'
                        />
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                            placeholder="Email"
                            required
                            className='w-full border border-slate-200 rounded-lg px-4 py-3
                            text-slate-700 placeholder-slate-400 focus:outline-none
                            focus:border-[#19B69F]'
                        />

                        <div className='relative'>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                 minLength={12}
                                pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^a-zA-Z0-9]).{12,}"
                                title="At least 12 characters, including uppercase, lowercase, a number, and a symbol."
                                required
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Password"
                                className='w-full border border-slate-200 rounded-lg ps-4 pe-11 py-3
                                text-slate-700 placeholder-slate-400 focus:outline-none focus:border-[#19B69F] 
                                transition-all'
                            />

                            <button
                                type='button'
                                onClick={() => setShowPassword(!showPassword)}
                                className='absolute end-3 top-1/2 -translate-y-1/2 text-slate-400
                                hover:text-slate-600'
                            >
                                {showPassword ? (
                                    <EyeOff className="w-5 h-5" />
                                ) : (
                                    <Eye className="w-5 h-5" />
                                )}
                            </button>
                        </div>

                        <input
                            type={showPassword ? 'text' : 'password'}
                            value={passwordConfirmation}
                            onChange={(e) => setPasswordConfirmation(e.target.value)}
                            placeholder="Confirm password"
                            required
                            className='w-full border border-slate-200 rounded-lg ps-4 pe-11 py-3
                                text-slate-700 placeholder-slate-400 focus:outline-none focus:border-[#19B69F]
                                transition-all'
                        />

                        <label className="flex items-center gap-2 cursor-pointer mt-1">
                            <input
                                type="checkbox"
                                required
                                className="rounded border-slate-300 text-primary h-4 w-4 accent-primary"
                            />
                            <span className="text-xs text-slate-500">
                                I agree to the <Link to="/terms-of-service" className="text-[#19B69F] hover:underline">
                                    Terms of Service</Link> & <Link to="/privacy-policy" className="text-[#19B69F] hover:underline">
                                    Privacy Policy</Link>
                            </span>
                        </label>


                        <button type="submit" disabled={Loading} className='bg-[#19B69F] hover:bg-[#149582] text-white font-semibold px-4 
                          py-3 rounded-lg transition-colors'>{!Loading ? 'Sign up' : 'Loading...'}</button>
                    </form>
                </div>
            </div>
        </div>
    );
}
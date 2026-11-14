import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useSearchParams } from 'react-router-dom';
import { Eye, EyeOff, ArrowLeft } from 'lucide-react';

function getCsrfToken() {
  const match = document.cookie.match(/XSRF-TOKEN=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

export default function LoginForm({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [needsTwoFactor, setNeedsTwoFactor] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const [code, setCode] = useState('');

  useEffect(() => {
    if (searchParams.get('2fa') === 'pending')
      setNeedsTwoFactor(true);
  }, [searchParams])



  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    try {
      await axios.get('/sanctum/csrf-cookie', {
        withCredentials: true,
      });

      const token = getCsrfToken();

      const res = await axios.post(
        '/api/login',
        { email, password },
        {
          withCredentials: true,
          headers: { 'X-XSRF-TOKEN': token },
        }
      );

      if (res.data.two_factor_required) {
        setSearchParams({'2fa': 'pending'});
        setNeedsTwoFactor(true);
        setError('');
        return;
      }

      onLoginSuccess(res.data.user);
    } catch (err) {

      if (err.response && err.response.status === 422) {
        const validationErrors = err.response.data.errors;
        const firstErrorKey = Object.keys(validationErrors)[0];
        const firstErrorMessage = validationErrors[firstErrorKey][0];

        setError(firstErrorMessage);
      } else {
        setError('Login failed. Check your details..');
      }
    }
  }

  async function handleVerifyCode(e) {
    e.preventDefault();
    setError('');

    try {
      const token = getCsrfToken();

      const res = await axios.post(
        '/api/login/verify-2fa',
        { code },
        { withCredentials: true, headers: { 'X-XSRF-TOKEN': token } }
      );

      onLoginSuccess(res.data.user);
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError('Invalid 2FA code. Please try again.');
      }
    }

  }
  if (needsTwoFactor) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 to-sky-100 relative text-center ">
        <div className="flex items-center justify-center min-h-screen px-4">
          <div className="w-full max-w-md bg-white shadow-xl p-10 rounded-lg">
            <h1 className="text-2xl font-bold text-slate-800 mb-2">Two-factor authentication</h1>
            <p className="text-slate-500 text-sm mb-6">
              Enter the 6-digit code from your authenticator app
            </p>

            <form onSubmit={handleVerifyCode} className="flex flex-col gap-4">
              <input
                type="text"
                inputMode='numeric'
                maxLength={6}
                minLength={6}
                pattern='[0-9]{6}'
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="000000"
                required
                className="w-full border border-slate-200 rounded-lg px-4 py-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-[#19B69F] text-center text-lg tracking-widest"
              />

              <div className="min-h-5  text-center">
                {error ? <p className="text-red-600 text-sm">{error}</p> : null}
              </div>

              <button
                type="submit"
                className="bg-[#19B69F] hover:bg-[#149582] text-white font-semibold px-4 py-3 rounded-lg transition-colors"
              >
                Verify
              </button>

              <div className='text-center'>
                <button
                  type='button'
                  onClick={() => {setNeedsTwoFactor(false); window.history.replaceState({}, '', '/login');}}

                  className='inline-flex items-center gap-2 text-sm text-slate-500 hover:text-[#19B69F] transition-colors'
                >
                  <ArrowLeft className='w-4 h-4' />
                  Back to login
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-sky-100 relative">

      <div className="flex items-center justify-center min-h-screen px-4">

        <div className='w-full max-w-md bg-white shadow-xl p-10 rounded-lg'>

          <div className="flex items-center justify-between  mb-6">
            <h1 className='text-2xl font-bold text-slate-800'>Sign in</h1>
            <Link to="/register" className='text-[#19B69F] hover:underline 
            text-sm font-medium transition-colors'>
              I don't have an account
            </Link>
          </div>

          <button
            type='button'
            onClick={() => window.location.href = '/auth/google/redirect'}
            className='w-full flex items-center gap-3 border border-slate-200 
            rounded-lg px-4 py-3 mb-3 text-slate-600
        hover:bg-slate-50 transition-colors font-medium'
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="" className='w-5 h-5' />
            Sign in with google
          </button>

          <div className='flex items-center gap-3 my-6'>
            <div className='flex-1 h-px bg-slate-200' />
            <span className='text-slate-400 text-sm'>or</span>
            <div className='flex-1 h-px bg-slate-200' />
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <input
                type="email"
                value={email}
                required
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className='w-full border border-slate-200 rounded-lg px-4 py-3
                 text-slate-700 placeholder-slate-400 focus:outline-none
                  focus:border-[#19B69F]'
              />
            </div>

            <div className='relative'>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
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

            <div className='min-h-5 my-1'>
              {error ? (<p
                className='text-red-600 text-sm'
              >{error}
              </p>) : null}
            </div>

            <button
              type="submit"
              className='bg-[#19B69F] hover:bg-[#149582] text-white font-semibold px-4 
              py-3 rounded-lg transition-colors'
            >
              Log in
            </button>

            <div className="text-center mt-1">
              <Link
                to='/forgot-password'
                className="text-slate-600 hover:text-[#19B69F] underline text-sm 
                transition-colors"
              >
                Can't sign in
              </Link>
            </div>

          </form>

          <div className='border-t border-slate-200 mt-6 pt-6'>
            <p className='text-xs text-slate-400'>
              By signing in you agree to WanderMatch's
              <a href="/terms-of-service" className="underline hover:text-[#19B69F] transition-colors">
                Terms of Service</a> and {' '}
              <a href="/privacy-policy" className="underline hover:text-[#19B69F] transition-colors">
                Privacy Policy</a>
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
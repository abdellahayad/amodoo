import axios from "axios";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { toast } from "react-toastify";



function getCsrfToken() {
    const match = document.cookie.match(/XSRF-TOKEN=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : null;
}

export default function ChangePasswordForm({ onSuccess }) {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    // const [error, toast.error] = useState('');
    const [success, setSuccess] = useState(false);


    async function handleSubmit(e) {
        e.preventDefault();
        setSuccess('');

        try {

            await axios.get('/sanctum/csrf-cookie', { withCredentials: true, });

            const token = getCsrfToken();

            await axios.put('/api/profile/password',
                {
                    current_password: currentPassword,
                    password: newPassword,
                    password_confirmation: confirmPassword,
                },
                {
                    withCredentials: true,
                    headers: { 'X-XSRF-TOKEN': token },
                });

            setSuccess(true);
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');

            setTimeout(() => {
                if (onSuccess) {
                    onSuccess();
                }
            }, 1500)

        } catch (err) {
            const message =
                err.response?.data?.message ||
                Object.values(err.response?.data?.errors || {})[0]?.[0] ||
                'Update failed.';
            toast.error(message);
        }
    }

    return (
        <div>
            {success
                ? (
                    <div className='text-center py-6'>
                        <CheckCircle2 className='w-16 h-16 text-primary mx-auto mb-4 animate-bounce' />
                        <h2 className='text-xl font-bold mb-1 text-slate-800'>Password Updated!</h2>
                        <p className='text-sm text-slate-500'>Your password has been changed successfully</p>
                    </div>
                )
                : (

                    <form
                        onSubmit={handleSubmit}
                        className='flex flex-col gap-3'
                    >
                        <input
                            type="password"
                            value={currentPassword}
                            required
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            placeholder="Current password"
                            className='w-full border border-slate-200 rounded-lg px-4 py-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-primary '
                        />
                        <input
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="New password"
                            minLength={12}
                            pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^a-zA-Z0-9]).{12,}"
                            title="At least 12 characters, including uppercase, lowercase, a number, and a symbol."
                            required
                            className='w-full border border-slate-200 rounded-lg px-4 py-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-primary '
                        />
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Confirm new password"
                            minLength={12}
                            required
                            className='w-full border border-slate-200 rounded-lg px-4 py-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-primary '
                        />

                        {/* <div className="min-h-5 my-1">
                            {error ? <p className="text-red-600 text-sm text-center">{error}</p> : null}
                        </div> */}

                        <button type='submit'
                            className='w-full bg-[#19B69F]  hover:bg-[#149582] text-white font-semibold py-3 rounded-lg  transition disabled:opacity-50 mt-2'>

                            Update Password
                        </button>
                    </form>
                )
            }
        </div>
    );
}
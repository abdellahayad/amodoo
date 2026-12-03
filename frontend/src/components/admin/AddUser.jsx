import { useState } from 'react';
import axios from 'axios';
import { Eye, EyeOff, X } from 'lucide-react';
import { toast } from 'react-toastify';

export default function AddUser({ onClose, onUserCreated }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    const [role, setRole] = useState('user');

    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();

        if (password !== passwordConfirmation) {
            toast.error('The password confirmation does not match.');
            return;
        }

        setLoading(true);

        try {
            const res = await axios.post(
                '/api/admin/users',
                {
                    name,
                    email,
                    password,
                    password_confirmation: passwordConfirmation,
                },
            );

            toast.success('User created successfully!');

            onUserCreated(res.data.user ?? res.data);
            onClose();

        } catch (err) {
            console.error(err.response?.data);

            if (err.response?.status === 422) {
                const errors = err.response.data.errors;

                if (errors) {
                    const firstError = Object.keys(errors)[0];
                    toast.error(errors[firstError][0]);
                } else {
                    toast.error(err.response.data.message);
                }
            } else {
                toast.error(
                    err.response?.data?.message ||
                    'Failed to create user.'
                );
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center
            bg-black/50 px-4">

            <div className="relative w-full max-w-md bg-white shadow-xl
                p-8 rounded-xl">

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">
                            Create User
                        </h2>

                        <p className="text-sm text-slate-500 mt-1">
                            Add a new user to amodoo.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-700"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit}
                    className="flex flex-col gap-4">

                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Name"
                        required
                        maxLength={255}
                        className="w-full border border-slate-200 rounded-lg
                        px-4 py-3 text-slate-700 placeholder-slate-400
                        focus:outline-none focus:border-[#19B69F]"
                    />

                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email"
                        required
                        className="w-full border border-slate-200 rounded-lg
                        px-4 py-3 text-slate-700 placeholder-slate-400
                        focus:outline-none focus:border-[#19B69F]"
                    />

                        <input
                            type='password'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Password"
                            minLength={12}
                            pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^a-zA-Z0-9]).{12,}"
                            title="At least 12 characters, including uppercase, lowercase, a number, and a symbol."
                            required
                            className="w-full border border-slate-200 rounded-lg
                            ps-4 pe-11 py-3 text-slate-700
                            placeholder-slate-400 focus:outline-none
                            focus:border-[#19B69F]"
                        />



                    <input
                        type='password'
                        value={passwordConfirmation}
                        onChange={(e) => setPasswordConfirmation(e.target.value)}
                        placeholder="Confirm password"
                        required
                        className="w-full border border-slate-200 rounded-lg
                        ps-4 pe-11 py-3 text-slate-700
                        placeholder-slate-400 focus:outline-none
                        focus:border-[#19B69F]"
                    />

                    <div className="flex items-center gap-3 mt-2">

                        <button
                            type="button"
                            onClick={onClose}
                            disabled={loading}
                            className="flex-1 border border-slate-200
                            text-slate-600 font-semibold px-4 py-3
                            rounded-lg hover:bg-slate-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 bg-[#19B69F]
                            hover:bg-[#149582] disabled:opacity-60
                            text-white font-semibold px-4 py-3
                            rounded-lg transition-colors"
                        >
                            {loading ? 'Creating...' : 'Create User'}
                        </button>

                    </div>
                </form>
            </div>
        </div>
    );
}

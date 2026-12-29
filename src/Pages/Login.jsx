import React, { useState } from 'react';
import api from '../Components/api/api';
import { Link, Navigate } from 'react-router';
import { useAuth } from '../Context/AuthContext';

export default function Login({ onSuccess }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();

    if (user) {
        return <Navigate to="/" replace />;
    }

    const handleLogin = async (e) => {
        e.preventDefault();
        setErrors({});

        try {
            setLoading(true);
            const res = await api.post('/login', { email, password });
            localStorage.setItem('token', res.data.token);
            onSuccess?.(res.data.user);
            window.location.reload();
        } catch (err) {
            console.log(err.response?.data);

            const fieldErrors = err.response?.data?.errors;
            setErrors({
                email: fieldErrors?.email?.[0],
                password: fieldErrors?.password?.[0],
                general: !fieldErrors
                    ? err.response?.data?.message || 'Kirishda xatolik yuz berdi'
                    : undefined,
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center px-4 py-10 overflow-hidden text-white">

            <div className="relative w-full max-w-[440px]">
                <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111218]/90 backdrop-blur-xl p-7 sm:p-9 shadow-2xl shadow-black/60">
                    <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-red-500/60 to-transparent" />

                    <div className="mb-8 text-center">
                        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500/20 to-rose-900/20 border border-red-500/25 mb-4 shadow-lg shadow-red-950/30">
                            <i className="bi bi-box-arrow-in-right text-2xl text-red-400"></i>
                        </div>

                        <div className="flex items-center justify-center gap-2 text-red-500 text-[10px] font-bold uppercase tracking-[3px] mb-2">
                            <span className="w-5 h-px bg-red-500/70"></span>
                            ITACHI Library
                            <span className="w-5 h-px bg-red-500/70"></span>
                        </div>

                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                            Tizimga kirish<span className="text-red-500">.</span>
                        </h1>
                        <p className="text-gray-500 text-xs sm:text-sm mt-2">
                            Hisobingizga kiring va mutolaani davom ettiring
                        </p>
                    </div>

                    {errors.general && (
                        <div className="mb-5 flex items-center gap-2.5 rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-xs sm:text-sm text-red-400">
                            <i className="bi bi-exclamation-circle-fill shrink-0"></i>
                            <span>{errors.general}</span>
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <label className="block text-[10px] font-bold uppercase tracking-[1.5px] text-gray-500 mb-2">
                                Email manzil
                            </label>
                            <div className="relative group">
                                <i className="bi bi-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-red-400 transition-colors"></i>
                                <input
                                    name="email"
                                    type="email"
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                                    }}
                                    value={email}
                                    placeholder="example@mail.com"
                                    className="w-full h-[48px] bg-[#191a22] border border-white/[0.07] rounded-xl pl-11 pr-4 text-sm text-white outline-none focus:border-red-500/50 focus:bg-[#1d1b23] focus:ring-2 focus:ring-red-500/10 transition-all placeholder:text-gray-600"
                                />
                            </div>
                            {errors.email && (
                                <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                                    <i className="bi bi-dot text-base"></i>
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-[10px] font-bold uppercase tracking-[1.5px] text-gray-500 mb-2">
                                Parol
                            </label>
                            <div className="relative group">
                                <i className="bi bi-lock absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-red-400 transition-colors"></i>
                                <input
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    onChange={(e) => {
                                        setPassword(e.target.value);
                                        if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                                    }}
                                    value={password}
                                    placeholder="••••••••"
                                    className="w-full h-[48px] bg-[#191a22] border border-white/[0.07] rounded-xl pl-11 pr-11 text-sm text-white outline-none focus:border-red-500/50 focus:bg-[#1d1b23] focus:ring-2 focus:ring-red-500/10 transition-all placeholder:text-gray-600"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors cursor-pointer"
                                >
                                    <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                                </button>
                            </div>
                            {errors.password && (
                                <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                                    <i className="bi bi-dot text-base"></i>
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        <button
                            disabled={loading}
                            type="submit"
                            className="w-full h-[48px] mt-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white text-sm font-semibold shadow-lg shadow-red-950/40 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Kirilmoqda...
                                </>
                            ) : (
                                <>
                                    <i className="bi bi-box-arrow-in-right"></i>
                                    Kirish
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-6 pt-5 border-t border-white/[0.06] text-center">
                        <p className="text-xs text-gray-500">
                            Hisobingiz yo‘qmi?{' '}
                            <Link
                                to="/register"
                                className="text-red-400 hover:text-red-300 font-semibold transition-colors"
                            >
                                Ro‘yxatdan o‘tish
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
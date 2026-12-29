import React, { useState, useRef } from 'react';
import { useAuth } from '../Context/AuthContext';
import api from '../Components/api/api';

function Settings() {
    const fileInputRef = useRef(null)
    const { user } = useAuth()
    const [currentPassword, setCurrentPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [password, setPassword] = useState('')
    const [name, setName] = useState(user?.name || '')
    const [type, setType] = useState('password')
    const [nameLoading, setNameLoading] = useState(false)
    const [imageLoading, setImageLoading] = useState(false)
    const [passwordLoading, setPasswordLoading] = useState(false)
    const [errors, setErrors] = useState({})
    const [successMessage, setSuccessMessage] = useState('')
    const [image, setImage] = useState(null)
    const [imagePreview, setImagePreview] = useState(user?.image ? `https://libary-laravel-production.up.railway.app/storage/${user.image}` : null)

    const handleErrors = (error) => {
        if (error?.response?.status === 422) {
            setErrors(error.response.data.errors || {
                general: error.response.data.message
            })
        } else {
            setErrors({
                general: error?.response?.data?.message || 'Serverda xatolik yuz berdi'
            })
        }
    }

    const toggleVisible = () => {
        if (type === 'password') {
            setType('text')
        } else {
            setType('password')
        }
    }

    const handleImageChange = (e) => {
        const file = e.target.files[0]
        if (!file) return
        setErrors((prev) => ({ ...prev, image: undefined, general: undefined }))
        setImage(file)
        setImagePreview(URL.createObjectURL(file))
    }

    const uploadImage = async () => {
        if (!image) return

        setImageLoading(true)
        setErrors({})
        setSuccessMessage('')

        try {
            const formData = new FormData()
            formData.append('image', image)
            formData.append('_method', 'PUT')

            const response = await api.post('/profile/image', formData)

            console.log(response.data)

            window.location.reload()
        } catch (error) {
            console.log(error.response?.data || error)

            handleErrors(error)
        } finally {
            setImageLoading(false)
        }
    }

    const updateName = async (e) => {
        e.preventDefault()
        setNameLoading(true)
        setErrors({})
        setSuccessMessage('')
        try {
            await api.put('/profile', { name })
            window.location.reload()
        } catch (error) {
            handleErrors(error)
        } finally {
            setNameLoading(false)
        }
    }

    const updatePassword = async (e) => {
        e.preventDefault()
        setPasswordLoading(true)
        setErrors({})
        setSuccessMessage('')
        try {
            const res = await api.put('/profile/password', {
                current_password: currentPassword,
                password,
                password_confirmation: confirmPassword
            })

            setCurrentPassword('')
            setPassword('')
            setConfirmPassword('')
            if (res.data?.success) {
                setSuccessMessage('Parol muvaffaqiyatli yangilandi!')
            }
        } catch (error) {
            handleErrors(error)
            console.error('Xatolik: ', error)
        } finally {
            setPasswordLoading(false)
        }
    }

    return (
        <div className="relative isolate min-h-screen overflow-hidden text-white">

            <div className="relative max-w-[1250px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10">

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8">

                    <div>
                        <div className="flex items-center gap-2 text-red-500 text-[11px] font-bold uppercase tracking-[3px] mb-3">
                            <span className="w-7 h-px bg-red-500"></span>
                            Account management
                        </div>

                        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                            Settings<span className="text-red-500">.</span>
                        </h1>

                        <p className="text-gray-500 text-sm mt-2">
                            Profilingiz va hisobingizni boshqaring.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-emerald-500/15 bg-emerald-500/[0.06] w-fit">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]"></span>
                        <span className="text-xs text-emerald-400 font-medium">
                            Account protected
                        </span>
                    </div>
                </div>

                {successMessage && (
                    <div className="mb-5 flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
                        <i className="bi bi-check-circle-fill"></i>
                        {successMessage}
                    </div>
                )}

                {errors.general && (
                    <div className="mb-5 flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                        <i className="bi bi-exclamation-circle-fill"></i>
                        {errors.general}
                    </div>
                )}

                <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111218]/90 backdrop-blur-xl p-6 sm:p-8 mb-6">

                    <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/[0.09] blur-[100px] rounded-full pointer-events-none" />

                    <div className="absolute right-8 top-0 bottom-0 hidden lg:flex items-center opacity-[0.035] pointer-events-none">
                        <i className="bi bi-shield-lock-fill text-[220px]"></i>
                    </div>

                    <div className="relative flex flex-col sm:flex-row sm:items-center gap-6">

                        <div className="relative w-24 h-24 shrink-0">

                            <div className="absolute inset-0 bg-red-600 blur-2xl opacity-30 rounded-2xl" />

                            <div className="relative w-full h-full rounded-2xl overflow-hidden bg-gradient-to-br from-red-500 via-red-700 to-[#320008] border border-red-400/30 flex items-center justify-center text-4xl font-black">

                                {imagePreview ? (
                                    <img
                                        src={imagePreview}
                                        alt="Profile"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    user?.name?.[0]?.toUpperCase() || 'U'
                                )}

                            </div>

                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="absolute -bottom-2 -right-2 w-9 h-9 rounded-xl bg-red-600 hover:bg-red-500 border-[3px] border-[#111218] flex items-center justify-center"
                            >
                                <i className="bi bi-camera-fill text-sm" />
                            </button>

                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                hidden
                                onChange={handleImageChange}
                            />

                        </div>

                        <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-3">
                                <h2 className="text-2xl font-bold tracking-tight">
                                    {user?.name}
                                </h2>

                                <span className="px-2.5 py-1 rounded-md bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-bold uppercase tracking-wider">
                                    {user?.role}
                                </span>
                            </div>

                            <p className="text-gray-500 text-sm mt-2">
                                {user?.email}
                            </p>

                            {errors.image && (
                                <p className="text-red-500 text-sm mt-2">
                                    {errors.image[0]}
                                </p>
                            )}
                        </div>

                        {image && (
                            <button
                                type="button"
                                onClick={uploadImage}
                                disabled={imageLoading}
                                className="shrink-0 px-5 py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 disabled:opacity-50 text-sm font-semibold transition-all"
                            >
                                <i className="bi bi-cloud-arrow-up mr-2"></i>
                                {imageLoading ? 'Uploading...' : 'Save photo'}
                            </button>
                        )}

                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111218]/95 backdrop-blur-xl p-5 sm:p-7">

                        <div className="absolute top-0 right-0 w-40 h-40 bg-red-600/[0.06] blur-[70px] rounded-full pointer-events-none"></div>

                        <div className="relative flex items-center gap-3 mb-7">
                            <div className="w-11 h-11 rounded-xl bg-red-500/10 border border-red-500/10 flex items-center justify-center">
                                <i className="bi bi-person-vcard text-xl text-red-400"></i>
                            </div>

                            <div>
                                <h2 className="font-bold text-base">Personal Information</h2>
                                <p className="text-gray-500 text-xs mt-1">
                                    Shaxsiy ma'lumotlaringiz
                                </p>
                            </div>
                        </div>

                        <form onSubmit={updateName} className="relative space-y-5">

                            <div>
                                <label className="block text-[10px] font-bold tracking-[1.5px] text-gray-500 mb-2.5">
                                    FULL NAME
                                </label>

                                <div className="relative group">
                                    <i className="bi bi-person absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-red-400 transition-colors"></i>

                                    <input
                                        type="text"
                                        name='name'
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Enter your name"
                                        className="w-full h-[50px] bg-[#191a22] border border-white/[0.07] rounded-xl pl-11 pr-4 text-sm text-white outline-none focus:border-red-500/50 focus:bg-[#1d1b23] focus:ring-2 focus:ring-red-500/10 transition-all placeholder:text-gray-600"
                                    />
                                </div>
                                {errors.name && (
                                    <p className='text-red-600 text-sm mt-1'>{errors.name[0]}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-[10px] font-bold tracking-[1.5px] text-gray-500 mb-2.5">
                                    EMAIL ADDRESS
                                </label>

                                <div className="relative">
                                    <i className="bi bi-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>

                                    <input
                                        type="email"
                                        value={user?.email}
                                        readOnly
                                        className="w-full h-[50px] bg-[#191a22]/70 border border-white/[0.05] rounded-xl pl-11 pr-11 text-sm text-gray-500 outline-none cursor-not-allowed"
                                    />

                                    <i className="bi bi-lock-fill absolute right-4 top-1/2 -translate-y-1/2 text-gray-600"></i>
                                </div>
                                {errors.email && (
                                    <p className='text-red-600 text-sm mt-1'>{errors.email[0]}</p>
                                )}
                                <p className="text-[10px] text-gray-600 mt-2">
                                    Email manzilingizni o'zgartirib bo'lmaydi.
                                </p>
                            </div>
                            <div className="pt-5 gap-3 border-t border-white/[0.06] flex justify-end items-center">
                                <button disabled={nameLoading} className="px-5 py-3 disabled:cursor-not-allowed rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-sm font-semibold shadow-lg shadow-red-950/30 transition-all hover:-translate-y-0.5">
                                    <i className="bi bi-check2-circle mr-2"></i>
                                    {nameLoading ? 'Loading...' : 'Save changes'}
                                </button>
                            </div>

                        </form>
                    </div>

                    <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111218]/95 backdrop-blur-xl p-5 sm:p-7">

                        <div className="absolute top-0 right-0 w-40 h-40 bg-purple-600/[0.07] blur-[70px] rounded-full pointer-events-none"></div>

                        <div className="relative flex items-center gap-3 mb-7">
                            <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/10 flex items-center justify-center">
                                <i className="bi bi-shield-lock text-xl text-purple-400"></i>
                            </div>

                            <div>
                                <h2 className="font-bold text-base">Password & Security</h2>
                                <p className="text-gray-500 text-xs mt-1">
                                    Hisobingiz xavfsizligini boshqaring.
                                </p>
                            </div>
                        </div>

                        <form onSubmit={updatePassword} className="relative space-y-5">

                            <div>
                                <label className="block text-[10px] font-bold tracking-[1.5px] text-gray-500 mb-2.5">
                                    CURRENT PASSWORD
                                </label>

                                <div className="relative group">
                                    <i className="bi bi-lock absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-purple-400 transition-colors"></i>

                                    <input
                                        type={type}
                                        value={currentPassword}
                                        onChange={(e) => setCurrentPassword(e.target.value)}
                                        placeholder="Enter current password"
                                        className="w-full h-[50px] bg-[#191a22] border border-white/[0.07] rounded-xl pl-11 pr-11 text-sm text-white outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/10 transition-all placeholder:text-gray-600"
                                    />

                                    <button type='button' onClick={toggleVisible}>
                                        <i className={`absolute cursor-pointer right-4 top-1/2 -translate-y-1/2 text-gray-500 ${type === 'password' ? 'bi bi-eye' : 'bi bi-eye-slash'}`}></i>
                                    </button>
                                </div>
                                {errors.current_password && (
                                    <p className='text-red-600 text-sm mt-1'>{errors.current_password[0]}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-[10px] font-bold tracking-[1.5px] text-gray-500 mb-2.5">
                                    NEW PASSWORD
                                </label>

                                <div className="relative group">
                                    <i className="bi bi-key absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-purple-400 transition-colors"></i>

                                    <input
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        type="password"
                                        placeholder="Enter new password"
                                        className="w-full h-[50px] bg-[#191a22] border border-white/[0.07] rounded-xl pl-11 pr-4 text-sm text-white outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/10 transition-all placeholder:text-gray-600"
                                    />
                                </div>
                                {errors.password && (
                                    <p className='text-red-600 text-sm mt-1'>{errors.password[0]}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-[10px] font-bold tracking-[1.5px] text-gray-500 mb-2.5">
                                    CONFIRM PASSWORD
                                </label>

                                <div className="relative group">
                                    <i className="bi bi-shield-check absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-purple-400 transition-colors"></i>

                                    <input
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        type="password"
                                        placeholder="Confirm new password"
                                        className="w-full h-[50px] bg-[#191a22] border border-white/[0.07] rounded-xl pl-11 pr-4 text-sm text-white outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/10 transition-all placeholder:text-gray-600"
                                    />
                                </div>
                                {errors.password_confirmation && (
                                    <p className='text-red-600 text-sm mt-1'>{errors.password_confirmation[0]}</p>
                                )}
                            </div>

                            <div className="pt-5 border-t border-white/[0.06]">
                                <div className="flex items-center gap-2 mb-4 text-[11px] text-gray-500">
                                    <i className="bi bi-info-circle text-purple-400"></i>
                                    Parol kamida 8 ta belgidan iborat bo'lishi kerak.
                                </div>

                                <button disabled={passwordLoading} type='submit' className="disabled:cursor-not-allowed w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-sm font-semibold shadow-lg shadow-purple-950/30 transition-all hover:-translate-y-0.5">
                                    <i className="bi bi-shield-check mr-2"></i>
                                    {passwordLoading ? 'Loading...' : 'Update password'}
                                </button>
                            </div>

                        </form>
                    </div>

                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-8 pt-5 border-t border-white/[0.06]">
                    <p className="text-[11px] text-gray-600">
                        © 2026 ITACHI Library
                    </p>

                    <p className="text-[11px] text-gray-600 flex items-center gap-2">
                        <i className="bi bi-shield-check text-emerald-500"></i>
                        Your privacy matters.
                    </p>
                </div>

            </div>
        </div>
    );
}

export default Settings;
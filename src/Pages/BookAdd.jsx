
import React, { useEffect, useState } from 'react'
import api from '../Components/api/api'

function BookAdd() {
    const [loading, setLoading] = useState(false)
    const [categories, setCategories] = useState([])

    const [form, setForm] = useState({
        title: '',
        description: '',
        category_id: '',
        author: '',
        publisher: '',
        language: '',
        publish_year: '',
        cover_image: '',
        book_pdf: null
    })

    const getCategories = async () => {
        try {
            const res = await api.get('/categories')
            setCategories(res.data)
        } catch (error) {
            console.log('STATUS:', error.response?.status)
            console.log('ERROR:', error.response?.data)
        }
    }

    const handleChange = (e) => {
        const { name, value, type, files } = e.target

        setForm(prev => ({
            ...prev,
            [name]: type === 'file' ? files[0] : value
        }))
    }

    const handleAdd = async (e) => {
        e.preventDefault()

        try {
            setLoading(true)

            const formData = new FormData()

            Object.entries(form).forEach(([key, value]) => {
                if (value !== null && value !== '') {
                    formData.append(key, value)
                }
            })

            const res = await api.post('/books', formData)

            console.log('Success:', res.data)

            alert("Kitob muvaffaqiyatli qo'shildi!")

            setForm({
                title: '',
                description: '',
                category_id: '',
                author: '',
                publisher: '',
                language: '',
                publish_year: '',
                cover_image: '',
                book_pdf: null
            })

            e.target.reset()

        } catch (error) {
            console.log('Status:', error?.response?.status)
            console.log('Xatolik:', error?.response?.data)

            if (error?.response?.status === 422) {
                alert("Ma'lumotlarni tekshiring. Ayrim maydonlar noto'g'ri!")
            } else if (error?.response?.status === 413) {
                alert("PDF fayl hajmi juda katta!")
            } else {
                alert("Kitob qo'shishda xatolik yuz berdi!")
            }

        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getCategories()
    }, [])

    const inputClass = `
        w-full px-4 py-3.5 rounded-xl
        bg-[#0c0f16]/80
        border border-white/[0.08]
        text-white text-sm
        placeholder:text-gray-600
        outline-none
        transition-all duration-300
        hover:border-white/20
        focus:border-rose-500/60
        focus:bg-[#11141d]
        focus:ring-4 focus:ring-rose-500/10
    `

    const labelClass = `
        block text-sm font-medium text-gray-300 mb-2
    `

    return (
        <div className="relative z-10 text-white max-w-5xl mx-auto pb-10">

            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-3 mb-3">

                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-red-600 to-rose-900 flex items-center justify-center shadow-lg shadow-red-900/30">
                        <i className="bi bi-book-half text-xl"></i>
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Yangi kitob qo'shish
                        </h1>

                        <p className="text-xs text-gray-500 mt-1">
                            Kutubxonaga yangi kitob ma'lumotlarini kiriting
                        </p>
                    </div>

                </div>

                <div className="h-px bg-gradient-to-r from-red-500/40 via-white/10 to-transparent mt-6"></div>
            </div>

            <form onSubmit={handleAdd} className="space-y-6">

                {/* Main information */}
                <div className="bg-[#12151c]/80 backdrop-blur-xl border border-white/[0.07] rounded-2xl p-5 sm:p-7 shadow-xl">

                    <div className="flex items-center gap-2 mb-6">
                        <i className="bi bi-info-circle text-rose-500 text-lg"></i>

                        <h2 className="font-semibold text-base">
                            Asosiy ma'lumotlar
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                        {/* Title */}
                        <div className="sm:col-span-2">
                            <label className={labelClass}>
                                Kitob nomi *
                            </label>

                            <input
                                type="text"
                                name="title"
                                value={form.title}
                                onChange={handleChange}
                                placeholder="Masalan: Clean Code"
                                className={inputClass}
                                required
                            />
                        </div>

                        {/* Description */}
                        <div className="sm:col-span-2">
                            <label className={labelClass}>
                                Kitob tavsifi *
                            </label>

                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                placeholder="Kitob haqida qisqacha ma'lumot..."
                                rows="5"
                                className={`${inputClass} resize-none`}
                                required
                            />
                        </div>

                        {/* Author */}
                        <div>
                            <label className={labelClass}>
                                Muallif *
                            </label>

                            <input
                                type="text"
                                name="author"
                                value={form.author}
                                onChange={handleChange}
                                placeholder="Muallif ismi"
                                className={inputClass}
                                required
                            />
                        </div>

                        {/* Publisher */}
                        <div>
                            <label className={labelClass}>
                                Nashriyot *
                            </label>

                            <input
                                type="text"
                                name="publisher"
                                value={form.publisher}
                                onChange={handleChange}
                                placeholder="Nashriyot nomi"
                                className={inputClass}
                                required
                            />
                        </div>

                        {/* Language */}
                        <div>
                            <label className={labelClass}>
                                Til *
                            </label>

                            <select
                                name="language"
                                value={form.language}
                                onChange={handleChange}
                                className={`${inputClass} cursor-pointer`}
                                required
                            >
                                <option value="" className="bg-[#12151c]">
                                    Tilni tanlang
                                </option>

                                <option value="Uzbek" className="bg-[#12151c]">
                                    O'zbek
                                </option>

                                <option value="Russian" className="bg-[#12151c]">
                                    Rus
                                </option>

                                <option value="English" className="bg-[#12151c]">
                                    Ingliz
                                </option>
                            </select>
                        </div>

                        {/* Publish year */}
                        <div>
                            <label className={labelClass}>
                                Nashr yili *
                            </label>

                            <input
                                type="number"
                                name="publish_year"
                                value={form.publish_year}
                                onChange={handleChange}
                                placeholder="Masalan: 2024"
                                className={inputClass}
                                required
                            />
                        </div>

                        {/* Category */}
                        <div className="sm:col-span-2">
                            <label className={labelClass}>
                                Kitob kategoriyasi *
                            </label>

                            <select
                                name="category_id"
                                value={form.category_id}
                                onChange={handleChange}
                                className={`${inputClass} cursor-pointer`}
                                required
                            >
                                <option value="" className="bg-[#12151c]">
                                    Kategoriyani tanlang
                                </option>

                                {categories.map((category) => (
                                    <option
                                        key={category.id}
                                        value={category.id}
                                        className="bg-[#12151c]"
                                    >
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                    </div>
                </div>

                {/* Files */}
                <div className="bg-[#12151c]/80 backdrop-blur-xl border border-white/[0.07] rounded-2xl p-5 sm:p-7 shadow-xl">

                    <div className="flex items-center gap-2 mb-6">
                        <i className="bi bi-cloud-upload text-rose-500 text-lg"></i>

                        <h2 className="font-semibold text-base">
                            Kitob fayllari
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                        {/* Cover Image */}

                        <div>
                            <label className={labelClass}>
                                JPG PNG WEBP kitob ustki qismi *
                            </label>

                            <input
                                type="file"
                                name="cover_image"
                                accept='image/*'
                                onChange={handleChange}
                                className={`${inputClass} file:mr-3 file:rounded-lg file:border-0 file:bg-rose-600 file:px-3 file:py-2 file:text-white file:font-medium file:cursor-pointer cursor-pointer`}
                                required
                            />

                            {form.cover_image && (
                                <div className="mt-3 flex items-center gap-2 text-emerald-400 text-xs">

                                    <i className="bi bi-file-earmark-pdf text-lg"></i>

                                    <span className="truncate">
                                        {form.cover_image.name}
                                    </span>

                                    <span className="text-gray-500 shrink-0">
                                        {(form.cover_image.size / (1024 * 1024)).toFixed(2)} MB
                                    </span>

                                </div>
                            )}

                            <p className="text-gray-500 text-xs mt-2">
                                Faqat PDF format. Maksimal hajm: 50 MB.
                            </p>
                        </div>

                        {/* PDF */}
                        <div>
                            <label className={labelClass}>
                                PDF kitob fayli *
                            </label>

                            <input
                                type="file"
                                name="book_pdf"
                                accept=".pdf,application/pdf"
                                onChange={handleChange}
                                className={`${inputClass} file:mr-3 file:rounded-lg file:border-0 file:bg-rose-600 file:px-3 file:py-2 file:text-white file:font-medium file:cursor-pointer cursor-pointer`}
                                required
                            />

                            {form.book_pdf && (
                                <div className="mt-3 flex items-center gap-2 text-emerald-400 text-xs">

                                    <i className="bi bi-file-earmark-pdf text-lg"></i>

                                    <span className="truncate">
                                        {form.book_pdf.name}
                                    </span>

                                    <span className="text-gray-500 shrink-0">
                                        {(form.book_pdf.size / (1024 * 1024)).toFixed(2)} MB
                                    </span>

                                </div>
                            )}

                            <p className="text-gray-500 text-xs mt-2">
                                Faqat PDF format. Maksimal hajm: 50 MB.
                            </p>
                        </div>

                    </div>
                </div>

                {/* Submit */}
                <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4">

                    <p className="text-xs text-gray-500">
                        <i className="bi bi-shield-check text-emerald-500 mr-1"></i>
                        Ma'lumotlarni saqlashdan oldin tekshiring.
                    </p>

                    <button
                        type="submit"
                        disabled={loading}
                        className="
                            w-full sm:w-auto
                            px-8 py-3.5 rounded-xl
                            bg-gradient-to-r from-red-700 via-rose-600 to-red-500
                            hover:from-red-600 hover:via-rose-500 hover:to-red-400
                            text-white font-semibold text-sm
                            shadow-lg shadow-red-900/30
                            hover:shadow-red-600/20
                            active:scale-[0.97]
                            transition-all duration-300
                            disabled:opacity-50 disabled:cursor-not-allowed
                            flex items-center justify-center gap-2
                        "
                    >
                        {loading ? (
                            <>
                                <i className="bi bi-arrow-repeat animate-spin text-lg"></i>
                                Saqlanmoqda...
                            </>
                        ) : (
                            <>
                                <i className="bi bi-plus-circle text-lg"></i>
                                Kitobni yaratish
                            </>
                        )}
                    </button>

                </div>

            </form>
        </div>
    )
}

export default BookAdd

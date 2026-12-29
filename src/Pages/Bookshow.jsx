import React, { useEffect, useState } from 'react'
import api from '../Components/api/api'
import { Link, useParams } from 'react-router'

function Bookshow() {
    const [books, setBooks] = useState([])
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [isSaved, setIsSaved] = useState(false)
    const { slug } = useParams()

    const getCoverImage = (image) => {
        if (!image) {
            return ''
        }

        if (image.startsWith('http://') || image.startsWith('https://')) {
            return image
        }

        return `https://libary-laravel-production.up.railway.app/storage/${image.replace(/^\/+/, '')}`
    }

    const saveBook = async (slug) => {
        if (!slug || saving) return

        try {
            setSaving(true)

            const res = await api.post(`/saved_books/${slug}/toggle`)

            setIsSaved(res.data.saved)

        } catch (error) {
            console.error(
                'Xatolik:',
                error.response?.data || error
            )
        } finally {
            setSaving(false)
        }
    }

    useEffect(() => {
        if (!slug) return
        const getBooks = async () => {
            try {
                setLoading(true)
                const res = await api.get(`/books/${slug}`)
                setBooks(res.data)

                const savedRes = await api.get('/saved_books')
                const saved = savedRes.data.some((book) => book.id === res.data.id)
                setIsSaved(saved)
            } catch (err) {
                console.error('Xatolik: ', err)
            } finally {
                setLoading(false)
            }
        }

        if (slug) {
            getBooks()
        }
    }, [slug])
    return (
        <div className="relative z-10 max-w-5xl mx-auto">
            <Link to="/" className="text-white flex items-center gap-2 mb-3 font-semibold cursor-pointer">
                <i className='bi bi-arrow-left'></i>
                <p>Back</p>
            </Link>
            <div className="flex flex-col md:flex-row gap-6 items-start rounded-2xl p-4 sm:p-6 border border-red-950/60 bg-gradient-to-br from-[#141720]/90 via-[#10131a]/90 to-[#0c0e13]/95 backdrop-blur-md shadow-2xl shadow-black/60">
                <div className="w-full md:w-72 max-h-[500px] overflow-hidden rounded-xl border border-gray-800/80 bg-white/5 shrink-0 shadow-lg shadow-black/50">
                    <img
                        src={getCoverImage(books.cover_image)}
                        alt={books?.title ?? books?.title ?? 'Kitob muqovasi'}
                        loading="lazy"
                        className="w-full h-full max-h-[500px] object-cover transition-transform duration-300 hover:scale-105"
                    />
                </div>

                <div className="w-full flex-1 rounded-xl border border-gray-800/80 bg-white/[0.02] p-4 sm:p-6 text-white space-y-5">
                    <div className="border-b border-gray-800/90 pb-4">
                        <span className="inline-block text-[11px] uppercase tracking-widest text-red-400/90 font-semibold mb-1.5">
                            Kitob ma'lumotlari
                        </span>
                        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                            {books?.title}
                        </h1>
                    </div>

                    {books.description && (
                        <div className="rounded-xl bg-black/25 border border-gray-800/60 p-3.5">
                            <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">
                                Kitob haqida
                            </p>
                            <p className="text-sm text-gray-200 leading-relaxed">
                                {books.description}
                            </p>
                        </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                        <div className="rounded-xl bg-white/[0.02] border border-gray-800/70 p-3 hover:border-red-500/40 transition-colors">
                            <p className="text-xs text-gray-400">Kitob yaratuvchisi</p>
                            <p className="font-semibold text-gray-100 mt-0.5">{books.author}</p>
                        </div>

                        <div className="rounded-xl bg-white/[0.02] border border-gray-800/70 p-3 hover:border-red-500/40 transition-colors">
                            <p className="text-xs text-gray-400">Kitobni chiqaruvchi odam</p>
                            <p className="font-semibold text-gray-100 mt-0.5">{books.publisher}</p>
                        </div>

                        <div className="rounded-xl bg-white/[0.02] border border-gray-800/70 p-3 hover:border-red-500/40 transition-colors">
                            <p className="text-xs text-gray-400">Kitob tili</p>
                            <p className="font-semibold text-gray-100 mt-0.5">{books.language}</p>
                        </div>

                        <div className="rounded-xl bg-white/[0.02] border border-gray-800/70 p-3 hover:border-red-500/40 transition-colors">
                            <p className="text-xs text-gray-400">Kitob chiqan yil</p>
                            <p className="font-semibold text-gray-100 mt-0.5">{books.publish_year}</p>
                        </div>

                        <div className="rounded-xl bg-white/[0.02] border border-gray-800/70 p-3 hover:border-red-500/40 transition-colors">
                            <p className="text-xs text-gray-400">Janr</p>
                            <p className="font-semibold text-gray-100 mt-0.5">{books?.category?.name}</p>
                        </div>

                        <button onClick={() => saveBook(books.slug)} disabled={saving} className="rounded-xl bg-white/[0.02] border border-gray-800/70 p-3 hover:border-red-500/40 transition-colors text-start">
                            <p className="font-semibold text-gray-100">{saving ? 'Kutilmoqda...' : isSaved ? 'Saqlanganlardan olish' : 'Saqlash'}</p>
                        </button>

                        <Link to={`/books/preview/${slug}`} className="rounded-xl bg-white/[0.02] border border-gray-800/70 cursor-pointer active:scale-[0.98]  p-3 hover:border-red-500/40 transition-colors">
                            <p className="font-semibold text-gray-100 mt-0.5 pointer-events-none select-none">Online Ko'rish</p>
                        </Link>

                        <div className="rounded-xl bg-white/[0.02] border border-gray-800/70 cursor-pointer active:scale-[0.98]  p-3 hover:border-red-500/40 transition-colors">
                            <p className="font-semibold text-gray-100 mt-0.5 pointer-events-none select-none">Yuklab olish</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Bookshow
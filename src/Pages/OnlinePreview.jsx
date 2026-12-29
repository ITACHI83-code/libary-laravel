import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import api from '../Components/api/api'

function OnlinePreview() {
    const [book, setBook] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const { slug } = useParams()

    useEffect(() => {
        if (!slug) return

        const fetchBook = async () => {
            try {
                setLoading(true)
                setError('')
                const res = await api.get(`/books/${slug}`)
                setBook(res.data?.data ?? res.data)
            } catch (error) {
                console.error('Xatolik: ', error)
                setError("Kitobni yuklashda xatolik yuz berdi qayta urinib ko'ring")
            } finally {
                setLoading(false)
            }
        }

        fetchBook()
    }, [slug])

    const pdfUrl = book?.book_pdf
        ? `https://libary-laravel-production.up.railway.app/storage/${book.book_pdf}`
        : ''

    if (loading) {
        return (
            <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-6 py-8 text-white text-sm sm:text-base">
                Yuklanmoqda...
            </div>
        )
    }

    if (error) {
        return (
            <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-6 py-8 text-white text-sm sm:text-base">
                {error}
            </div>
        )
    }

    return (
        <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-6 py-3 sm:py-5 space-y-3 sm:space-y-4">
            {/* Responsive header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-4 rounded-xl border border-gray-800/80 bg-[#10131a]/90 px-3.5 py-2.5 sm:px-4 sm:py-3 text-white">
                <div className="flex items-center gap-3 min-w-0">
                    <Link
                        to={`/books/${slug}`}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-gray-200 hover:text-red-400 shrink-0 transition-colors"
                    >
                        <i className="bi bi-arrow-left" />
                        <span>Orqaga</span>
                    </Link>

                    <h1 className="text-sm sm:text-base md:text-lg font-bold truncate">
                        {book?.title || 'Kitob preview'}
                    </h1>
                </div>

                {pdfUrl && (
                    <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                        <a
                            href={pdfUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3 py-1.5 rounded-lg border border-gray-700 bg-white/5 hover:bg-white/10 text-xs font-medium transition-colors"
                        >
                            Yangi oynada
                        </a>
                        <a
                            href={pdfUrl} target='_blank'
                            download
                            className="px-3 py-1.5 rounded-lg bg-red-600/85 hover:bg-red-600 text-xs font-medium transition-colors"
                        >
                            Yuklab olish
                        </a>
                    </div>
                )}
            </div>

            {/* Responsive PDF container */}
            <div className="w-full h-[72dvh] sm:h-[80dvh] md:h-[86dvh] min-h-[420px] rounded-xl overflow-hidden border border-gray-800 bg-[#10131a] shadow-xl">
                {pdfUrl ? (
                    <iframe
                        src={pdfUrl}
                        title={book?.title || 'PDF Preview'}
                        className="w-full h-full border-0"
                    />
                ) : (
                    <div className="h-full flex items-center justify-center p-4 text-center text-sm text-gray-300">
                        PDF fayl topilmadi.
                    </div>
                )}
            </div>
        </div>
    )
}

export default OnlinePreview
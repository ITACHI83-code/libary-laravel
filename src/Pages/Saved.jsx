import React, { useEffect, useState } from 'react'
import api from '../Components/api/api'
import { Link } from 'react-router'

function Saved() {
  const [saved, setSaved] = useState([])
  const [loading, setLoading] = useState(false)
  const [categories, setCategories] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')

  const getCategories = async () => {
    try {
      setLoading(true)
      await api.get('/categories').then((res) => setCategories(res.data))
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const getSaved = async () => {
    try {
      setLoading(true)
      const res = await api.get('/saved_books', {
        params: {
          search: search,
          category_id: category
        }
      })
      setSaved(res.data)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const getCoverImage = (image) => {
    if (!image) return
    if (image.startsWith('http://') || image.startsWith('https://')) {
      return image
    }

    return `https://libary-laravel-production.up.railway.app/${image.replace(/^\/+/, '')}`
  }

  useEffect(() => {
    getCategories()
  }, [])

  useEffect(() => {
    getSaved()
  }, [search, category])
  return (
    <div className='relative z-10 text-white'>
      <div className="flex items-center mb-5 gap-3">
        <div className="relative w-full group">
          <div className="absolute inset-0 rounded-2xl bg-blue-500/10 blur-xl opacity-0 group-focus-within:opacity-100 transition duration-500"></div>

          <div className="relative flex items-center">
            <i className='bi bi-search text-white absolute z-10 left-6'></i>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Kitob nomi..."
              className="
                w-full h-14
                pl-14 pr-12
                rounded-2xl
                bg-slate-900/70
                backdrop-blur-xl
                border border-white/10
                text-white text-sm
                placeholder:text-gray-500
                outline-none
                transition-all duration-300
                hover:border-white/20
                focus:border-blue-500/60
                focus:bg-slate-900/90
                focus:shadow-[0_0_25px_rgba(59,130,246,0.12)]
            "
            />

            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-5 text-gray-500 hover:text-white transition"
              >
                ✕
              </button>
            )}
          </div>
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="
        w-full sm:w-64 h-14
        px-4 rounded-2xl
        bg-slate-900/80
        border border-white/10
        text-white
        outline-none
        focus:border-blue-500/60
        transition duration-300
        cursor-pointer
    "
        >
          <option value="" className="bg-slate-900">
            Barcha kategoriyalar
          </option>

          {categories.map((item) => (
            <option
              key={item.id}
              value={item.id}
              className="bg-slate-900"
            >
              {item.name}
            </option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="min-w-0 rounded-xl p-3 border border-gray-700/60 bg-[#12151c]/80 backdrop-blur-sm shadow-lg relative z-10"
            >
              <div className="w-full aspect-[3/4] overflow-hidden rounded-lg bg-white/5 relative">
                <div className="w-full h-full animate-pulse bg-gradient-to-r from-slate-800/80 via-slate-700/60 to-slate-800/80"></div>
              </div>

              <div className="flex mt-3 items-center justify-between gap-3">
                <div className="h-4 sm:h-5 w-2/5 rounded-md bg-slate-700/70 animate-pulse"></div>
                <div className="h-4 w-28 rounded-md bg-slate-700/50 animate-pulse"></div>
              </div>
            </div>
          ))
        ) : (
          saved.map((book) => (
            <div
              key={book.id}
              className="min-w-0 rounded-xl p-3 border border-gray-700/60 bg-[#12151c]/80 backdrop-blur-sm shadow-lg relative z-10 text-white transition-all duration-300 hover:border-red-500/50 hover:-translate-y-0.5"
            >
              <div className="w-full aspect-[3/4] overflow-hidden rounded-lg bg-white/5">
                <img
                  src={getCoverImage(book.cover_image)}
                  alt={book.title ?? 'Kitob muqovasi'}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>

              {book.title && (
                <div className="flex mt-3 items-center justify-between">
                  <h3 className="text-sm sm:text-base font-semibold text-white truncate">
                    {book.title}
                  </h3>

                  <Link className='text-blue-500/60 flex items-center gap-2 undereffect font-semibold hover:text-blue-700/70 duration-200' to={`/books/${book.slug}`}>
                    <p>Kitobni to'liq ko'rish</p>
                    <i className='bi bi-arrow-right'></i>
                  </Link>
                </div>
              )}
            </div>
          ))
        )}
      </div>
      {saved.length === 0 &&
        <p className='text-center text-[30px]'>Siz hech qanday kitobni saqlamagansiz</p>
      }
    </div>
  )
}

export default Saved
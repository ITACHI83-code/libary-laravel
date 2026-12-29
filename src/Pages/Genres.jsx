import React, { useEffect, useState } from 'react'
import api from '../Components/api/api'

function Genres() {
  const [genres, setGenres] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const getGenres = async () => {
    try {
      const res = await api.get('/categories')
      setLoading(true)
      setGenres(res.data)
    } catch (error) {
      setError('Tizimda xatolik yuz berdi qayta urinib koring')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getGenres()
  }, [])
  return (
    <div className='relative z-10'>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {genres.map((genre) => (
          <div
            key={genre.id}
            className="min-w-0 rounded-xl p-3 border border-gray-700/60 bg-[#12151c]/80 backdrop-blur-sm shadow-lg relative z-10 text-white transition-all duration-300 hover:border-red-500/50 hover:-translate-y-0.5"
          >

              <div className="mt-3">
                <h3 className="text-[25px] font-semibold text-white truncate">
                  {genre.name}
                </h3>
                <h3 className='text-sm sm:text-base font-semibold mt-2'>
                  <p className='text-gray-500'>{genre.description}</p>
                </h3>
              </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Genres
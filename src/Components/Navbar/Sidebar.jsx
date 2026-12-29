
import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import hero from './Hero.png';
import { useAuth } from '../../Context/AuthContext';
import './Sidebar.css';

function Navbar() {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();
  const { user, loading, logout } = useAuth();
  const imagePreview = user?.image
    ? `https://libary-laravel-production.up.railway.app/storage/${user.image}`
    : null;

  useEffect(() => {
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  }, []);

  const menuItems = [
    { name: 'Asosiy Sahifa', path: '/', icon: 'bi-house-door' },
    ...(user?.role === 'admin'
      ? [{ name: "Kitob Qo'shish", path: '/book/add', icon: 'bi-plus' }]
      : []),
    { name: 'Janrlar', path: '/genres', icon: 'bi-grid' },
    ...(user
      ? [{ name: 'Saqlanganlar', path: '/saved', icon: 'bi-bookmark-heart' }]
      : []),
  ];

  return (
    <aside
      className={`${isOpen ? 'w-56 sm:w-64' : 'w-16 sm:w-20'
        } sticky shrink-0 top-0 min-h-screen bg-[#0f1115] text-gray-300 flex flex-col justify-between transition-all duration-300 relative select-none shadow-2xl`}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="absolute -right-3.5 top-15 bg-red-600 hover:bg-red-700 text-white w-7 h-7 rounded-full flex items-center justify-center shadow-lg shadow-red-600/40 transition-transform duration-200 z-10 cursor-pointer"
        title={isOpen ? "Yig'ish" : 'Ochish'}
      >
        <i
          className={`bi ${isOpen ? 'bi-chevron-left' : 'bi-chevron-right'
            } text-xs`}
        ></i>
      </button>

      <div>
        <div className="flex items-center justify-center border-b border-gray-800/80 h-24 px-2">
          <Link to="/" className="flex items-center justify-center overflow-hidden">
            <img
              src={hero}
              alt="Itachi Library"
              className={`transition-all duration-300 object-contain shrink-0 ${isOpen ? 'w-36 sm:w-44' : 'w-11 sm:w-14'
                }`}
            />
          </Link>
        </div>

        <div className="px-3 py-6">
          {isOpen && (
            <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 px-3 mb-3">
              Kutubxona Menyusi
            </p>
          )}

          <ul className="space-y-1.5">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;

              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    title={!isOpen ? item.name : ''}
                    className={`flex items-center gap-3.5 px-3 py-2.5 rounded-xl transition-all duration-200 group ${isActive
                      ? 'bg-gradient-to-r from-red-600/20 to-transparent text-red-500 border-l-4 border-red-600 font-medium'
                      : 'hover:bg-white/5 hover:text-white text-gray-400'
                      }`}
                  >
                    <i
                      className={`bi ${item.icon} text-lg transition-transform duration-200 group-hover:scale-110 ${isActive
                        ? 'text-red-500'
                        : 'text-gray-400 group-hover:text-red-400'
                        }`}
                    ></i>

                    {isOpen && (
                      <span className="truncate text-sm">{item.name}</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {!user && !loading && (
            <div
              className={`mx-1 mt-7 rounded-2xl relative overflow-hidden border border-white/[0.07] bg-gradient-to-br from-red-950/40 via-[#17141a] to-purple-950/30 shadow-lg transition-all duration-300 ${isOpen ? 'p-4' : 'p-2'
                }`}
            >
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-red-600/20 blur-3xl rounded-full pointer-events-none" />

              <div className="absolute -bottom-12 -left-10 w-24 h-24 bg-purple-600/20 blur-3xl rounded-full pointer-events-none" />

              {isOpen ? (
                <div className="relative z-10">
                  <div className="w-10 h-10 mb-3 rounded-xl bg-gradient-to-br from-red-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center">
                    <i className="bi bi-stars text-xl text-red-400"></i>
                  </div>

                  <h3 className="text-white text-sm font-bold mb-1">
                    Ko'proq imkoniyatlar!
                  </h3>

                  <p className="text-gray-400 text-xs leading-relaxed mb-4">
                    Hisobingizga kiring va kutubxonaning barcha imkoniyatlaridan foydalaning.
                  </p>

                  <div className="flex flex-col gap-2">
                    <Link
                      to="/login"
                      className="flex items-center justify-center gap-2 py-2.5 px-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 shadow-lg shadow-red-900/20 transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <i className="bi bi-box-arrow-in-right text-sm"></i>
                      Hisobga kirish
                    </Link>

                    <Link
                      to="/register"
                      className="flex items-center justify-center gap-2 py-2.5 px-2 rounded-xl text-xs font-semibold text-gray-300 bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] hover:text-white transition-all duration-300"
                    >
                      <i className="bi bi-person-plus text-sm"></i>
                      Ro'yxatdan o'tish
                      <i className="bi bi-arrow-up-right text-[10px]"></i>
                    </Link>
                  </div>

                  <p className="text-[10px] text-gray-600 text-center mt-3">
                    <i className="bi bi-shield-check mr-1"></i>
                    Bepul hisob yarating
                  </p>
                </div>
              ) : (
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <Link
                    to="/login"
                    title="Hisobga kirish"
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white bg-gradient-to-r from-red-600 to-rose-600 hover:scale-105 transition-all duration-300 shadow-lg shadow-red-900/20"
                  >
                    <i className="bi bi-box-arrow-in-right text-lg"></i>
                  </Link>

                  <Link
                    to="/register"
                    title="Ro'yxatdan o'tish"
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-300 bg-white/[0.05] border border-white/10 hover:bg-white/10 hover:text-white hover:scale-105 transition-all duration-300"
                  >
                    <i className="bi bi-person-plus text-lg"></i>
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="p-3 border-t border-gray-800/80 space-y-2">
        {user && (
          <Link
            to="/settings"
            className={`flex items-center gap-3.5 px-3 py-2.5 rounded-xl transition-all duration-200 ${location.pathname === '/settings'
              ? 'bg-red-600/20 text-red-500'
              : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
          >
            <i className="bi bi-gear text-lg"></i>
            {isOpen && <span className="text-sm">Sozlamalar</span>}
          </Link>
        )}

        {user && (
          <button
            onClick={logout}
            className="flex items-center gap-3.5 hover:bg-white/5 hover:text-white text-gray-400 w-full cursor-pointer px-3 py-2.5 rounded-xl transition-all duration-200"
          >
            <i className="bi bi-box-arrow-left"></i>
            {isOpen && <span>Accountdan chiqish</span>}
          </button>
        )}

        <div
          className={`flex items-center ${isOpen ? 'justify-start gap-2.5' : 'justify-center'
            } p-2 rounded-xl bg-white/[0.03] border border-white/5`}
        >
          {loading ? (
            <div className="w-full py-2 flex items-center justify-center">
              <span className="text-xs text-gray-400">
                {isOpen ? 'Yuklanmoqda...' : '...'}
              </span>
            </div>
          ) : user ? (
            <div
              className={`flex items-center ${isOpen ? 'gap-2.5 w-full' : 'justify-center'
                } min-w-0`}
            >
              <div className="w-9 h-9 min-w-[2.25rem] min-h-[2.25rem] rounded-lg bg-gradient-to-br from-red-600 to-red-900 flex items-center justify-center text-white font-bold shrink-0 shadow-md">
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

              {isOpen && (
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-white truncate">
                    {user.name}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    Kitobxon
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="w-full flex items-center justify-center">
              <i className="bi bi-person-circle text-xl text-gray-500"></i>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

export default Navbar;

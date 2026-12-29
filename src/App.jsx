import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Navbar from './Components/Navbar/Sidebar'
import Footer from './Components/Footer/Footer'
import Home from './Pages/Home'
import Login from './Pages/Login'
import Register from './Pages/Register'
import { Grid } from './Components/Background/Grid'
import Bookshow from './Pages/Bookshow'
import OnlinePreview from './Pages/OnlinePreview'
import Genres from './Pages/Genres'
import BookAdd from './Pages/BookAdd'
import { useAuth } from './Context/AuthContext'
import Saved from './Pages/Saved'
import Settings from './Pages/Settings'

function App() {
  const {user} = useAuth()
  return (
    <div>
      <Grid/>
      <BrowserRouter>
        <div className="flex">
          <div className="shrink-0">
            <Navbar />
          </div>

          <div className="flex-1 min-w-0 flex flex-col justify-between">
            <main className="flex-1 p-6">
              <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/login' element={<Login />} />
                <Route path='/register' element={<Register />} />
                <Route path='/books/:slug' element={<Bookshow/>}/>
                <Route path='/books/preview/:slug' element={<OnlinePreview/>}/>
                <Route path='/genres' element={<Genres/>}/>
                {user?.role === 'admin' && <Route path='/book/add' element={<BookAdd/>}/>}
                {user && <Route path='/saved' element={<Saved/>}/>}
                {user && <Route path='/settings' element={<Settings/>}/>}
              </Routes>
              <Footer />
            </main>
          </div>
        </div>
      </BrowserRouter>
    </div>
  )
}

export default App
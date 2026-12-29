import React, { createContext, useContext, useEffect, useState } from 'react'
import api from '../Components/api/api'

const AuthContext = createContext(null)
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const token = localStorage.getItem('token')

        if (!token) {
            setLoading(false)
            return
        }

        api.get('/user').then((res) => setUser(res.data)).catch(() => {
            localStorage.removeItem('token')
            setUser(null)
        }).finally(() => setLoading(false))
    }, [])

    const logout = async () => {
        try {
            await api.post('/logout')
        } finally {
            localStorage.removeItem('token')
            setUser(null)
        }
    }
    return (
        <AuthContext.Provider value={{ user, setUser, loading, setLoading, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)

import { createContext, useContext, useState } from 'react'
import { api } from '../lib/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('nexora_user')) || null
    } catch {
      return null
    }
  })

  async function login(email, password) {
    const data = await api('/auth/login.php', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })

    localStorage.setItem('nexora_token', data.token)
    localStorage.setItem('nexora_user', JSON.stringify(data.user))
    setUser(data.user)
    return data.user
  }

  async function register(name, email, password) {
    return api('/auth/register.php', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    })
  }

  function logout() {
    localStorage.removeItem('nexora_token')
    localStorage.removeItem('nexora_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)

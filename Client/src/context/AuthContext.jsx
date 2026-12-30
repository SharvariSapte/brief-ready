import { createContext, useContext, useState } from 'react'
import * as auth from '../services/authService'

const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(auth.getCurrentUser);
  const signup = async (form) => setUser(await auth.signup(form))
  const login = async (credentials) => setUser(await auth.login(credentials))
  const logout = () => { auth.logout(); setUser(null) }
  return (
  <AuthContext value={{ user, signup, login, logout }}>
    {children}
  </AuthContext>
)}

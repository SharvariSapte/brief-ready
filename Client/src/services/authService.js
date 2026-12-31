import axios from 'axios'
const API = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api'}/auth`,
})
export async function signup(form) {
  const { data } = await API.post('/register', form)
  localStorage.setItem('briefready:accessToken', data.accessToken)
  localStorage.setItem('briefready:refreshToken', data.refreshToken)
  localStorage.setItem('briefready:user', JSON.stringify(data.user))
  return data.user
}
export async function login(credentials) {
  const { data } = await API.post('/login', credentials)
  localStorage.setItem('briefready:accessToken', data.accessToken)
  localStorage.setItem('briefready:refreshToken', data.refreshToken)
  localStorage.setItem('briefready:user', JSON.stringify(data.user))

  return data.user
}
export const getCurrentUser = () =>
  JSON.parse(localStorage.getItem('briefready:user'))

export const logout = () => {
  localStorage.removeItem('briefready:user')
  localStorage.removeItem('briefready:accessToken')
  localStorage.removeItem('briefready:refreshToken')
}
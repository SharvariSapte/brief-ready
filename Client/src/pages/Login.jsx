import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { Sparkle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Button from '../components/shared/Button'

const fields = [['email', 'Email', 'email', 'email'], ['password', 'Password', 'password', 'current-password']]

export default function Login() {
  const { user, login } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  if (user) return <Navigate to={(user.role === 'client' && sessionStorage.getItem('join')) || `/${user.role}`} replace />
  const set = (key, value) => setForm({ ...form, [key]: value })
  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await login(form)
    } catch (err) {
      setError(err.response?.data?.message || 'Could not log in. Check your email and password.')
    }
  }
  return (
    <div className="grid min-h-screen place-items-center bg-mist p-5">
      <form onSubmit={submit} className="w-full max-w-md rounded-2xl border border-lilac bg-white p-8">
        <p className="flex items-center gap-3 text-2xl font-bold">
          <img src="logo.png" className='w-18'/>
          BriefReady</p>
        <h1 className="mt-6 text-2xl font-bold">Log in to your account</h1>
        {fields.map(([key, label, type, autoComplete]) => (
          <label key={key} className="mt-4 block font-medium">{label}
            <input required type={type} autoComplete={autoComplete} value={form[key]} onChange={(e) => set(key, e.target.value)} className="mt-1 w-full rounded-xl border border-[#cfc5f3] p-3 font-normal" />
          </label>
        ))}
        {error && <p role="alert" className="mt-4 text-sm text-red-600">{error}</p>}
        <Button type="submit" className="mt-6 w-full">Log in</Button>
        <p className="mt-4 text-center text-sm">New to BriefReady? <Link to="/signup" className="font-semibold text-brand">Create an account</Link></p>
      </form>
    </div>
  )
}
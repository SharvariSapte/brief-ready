import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { FishSymbol } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Button from '../components/shared/Button'

const roles = {
  provider: 'I deliver projects',
  client: 'I need a project done',
}
const fields = [
  ['name', 'Full name', 'text'],
  ['email', 'Email', 'email'],
  ['password', 'Password', 'password'],
]
export default function Signup() {
  const { user, signup } = useAuth()
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'provider',
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  if (user) return <Navigate to={(user.role === 'client' && sessionStorage.getItem('join')) || `/${user.role}`} replace />
  const set = (key, value) =>
    setForm((prev) => ({ ...prev, [key]: value }))

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      await signup(form)
    } catch (err) {
      setError(err.response?.data?.message || 'Could not sign up.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-mist p-5">
      <form
        onSubmit={submit}
        className="w-full max-w-md rounded-2xl border border-lilac bg-white p-8"
      >
        <p className="flex items-center gap-3 text-2xl font-bold">
          <img src="logo.png" className='w-18'/>
          BriefReady
        </p>

        <h1 className="mt-6 text-2xl font-bold">Create your account</h1>

        <fieldset className="mt-5 grid grid-cols-2 gap-3">
          <legend className="sr-only">Account type</legend>
          {Object.entries(roles).map(([role, hint]) => (
            <label
              key={role}
              className="cursor-pointer rounded-xl border border-lilac p-4 has-checked:border-brand has-checked:bg-lilac"
            >
              <input
                type="radio"
                name="role"
                checked={form.role === role}
                onChange={() => set('role', role)}
                className="accent-brand"
              />
              <span className="ml-2 font-semibold capitalize">{role}</span>
              <span className="block text-sm">{hint}</span>
            </label>
          ))}
        </fieldset>

        {fields.map(([key, label, type]) => (
          <label key={key} className="mt-4 block font-medium">
            {label}
            <input
              required
              type={type}
              minLength={key === 'password' ? 8 : undefined}
              value={form[key]}
              onChange={(e) => set(key, e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#cfc5f3] p-3 font-normal"
            />
          </label>
        ))}

        {error && (
          <p role="alert" className="mt-4 text-sm text-red-600">
            {error}
          </p>
        )}

        <Button type="submit" disabled={submitting} className="mt-6 w-full">
          {submitting ? 'Signing up...' : 'Sign up'}
        </Button>

        <p className="mt-4 text-center text-sm">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-brand">
            Log in
          </Link>
        </p>
      </form>
    </div>
  )
}

import React, { useState } from 'react'
import { User, Lock, Eye, EyeOff } from 'lucide-react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'

const SignInPage: React.FC = () => {
  const navigate = useNavigate()

  const [userId, setUserId] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.message || 'Login failed')
        setLoading(false)
        return
      }

      // ✅ Save token
      localStorage.setItem('admin_token', data.token)

      // ✅ Save user
      localStorage.setItem('user', JSON.stringify(data.user))

      // ✅ Redirect
      navigate({ to: '/dashboard' })

    } catch (err) {
      console.error(err)
      setError('Server not responding')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen bg-white font-sans">

      {/* LEFT SIDE */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-[#6366f1] items-center px-20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#8b5cf6] via-[#6366f1] to-[#0ea5e9]"></div>
        <div className="absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-[#a855f7] rounded-full blur-3xl opacity-30"></div>
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#06b6d4] rounded-full blur-3xl opacity-30"></div>

        <div className="relative z-10 text-white">
          <h1 className="text-6xl font-bold mb-6">
            Build your <br /> future with us.
          </h1>
          <p className="text-indigo-100 text-lg max-w-md">
            Access the most advanced dashboard for financial growth and management.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">

          {/* LOGO */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center mb-2 shadow border">
              <span className="text-2xl font-bold text-indigo-600">STG</span>
            </div>
            <span className="text-xs font-bold uppercase text-slate-700">
              Sun Trade Global
            </span>
          </div>

          <h2 className="text-3xl font-bold text-slate-900 mb-1">Sign In</h2>
          <p className="text-slate-400 text-sm mb-8">
            Welcome back! Enter your details below.
          </p>

          <form onSubmit={handleLogin} className="space-y-6">

            {/* USER ID */}
            <div>
              <label className="text-xs font-bold text-slate-700">User ID</label>
              <div className="relative mt-2">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  required
                  className="w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="text-xs font-bold text-slate-700">Password</label>
              <div className="relative mt-2">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-10 pr-10 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* OPTIONS */}
            <div className="flex justify-between text-xs">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Remember me
              </label>
              <a href="/auth/authPassRecovery" className="text-indigo-600">
                Forgot Password?
              </a>
            </div>

            {/* ERROR */}
            {error && (
              <div className="text-red-500 text-sm text-center">{error}</div>
            )}

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition disabled:opacity-50"
            >
              {loading ? 'Logging in...' : 'Login to Dashboard'}
            </button>
          </form>

          {/* FOOTER */}
          <div className="mt-6 text-center text-xs text-slate-500">
            Don’t have an account?{' '}
            <a href="/auth/register" className="text-indigo-600 font-bold">
              Register
            </a>
          </div>

        </div>
      </div>
    </div>
  )
}

export const Route = createFileRoute('/auth/')({
  component: SignInPage,
})

export default SignInPage
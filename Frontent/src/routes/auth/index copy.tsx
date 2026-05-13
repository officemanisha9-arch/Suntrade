import { createFileRoute, useNavigate } from '@tanstack/react-router'
import React, { useState } from 'react';

const DUMMY_USER = { userId: 'admin', password: '123456' };

const AdminLogin: React.FC = () => {
  const navigate = useNavigate();
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

 const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault()
  setError('')
  setLoading(true)

  setTimeout(() => {
    if (userId === 'admin' && password === '123456') {
      localStorage.setItem('admin_token', 'dummy_secure_token_123')
      localStorage.setItem('adminUser', JSON.stringify({ userId }))

      navigate({
        to: '/dashboard',
      })
    } else {
      setError('Invalid User ID or Password')
    }

    setLoading(false)
  }, 700)
}

  return (
    <div className="flex h-screen w-full overflow-hidden font-sans">
      <div className="relative hidden md:flex w-1/4 pl-68 flex-col items-center pt-61 z-10 bg-black">
        <div className="h-20 w-20 sm:w-24 sm:h-24">
          <img src="/logo.png" alt="Logo" className="h-full w-full object-contain" />
        </div>
      </div>

      <div className="relative flex flex-1 items-center justify-start bg-[#1a222a]">
        <div className="w-full max-w-sm rounded-lg bg-white p-8 -ml-40 z-10 shadow-2xl">
          <h2 className="mb-2 text-lg font-bold">Admin Login</h2>
          <p className="mb-6 text-sm text-gray-400">Use dummy credentials below</p>
          <div className="mb-4 rounded bg-gray-100 p-3 text-xs text-gray-700">
            User ID: <b>admin</b><br/>Password: <b>123456</b>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="text" placeholder="User ID" value={userId} onChange={(e) => setUserId(e.target.value)} className="w-full rounded border p-2 text-sm" required />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded border p-2 text-sm" required />
            {error && <p className="text-sm text-red-500">{error}</p>}
            <button type="submit" disabled={loading} className="w-full rounded bg-[#4ecdc4] py-2 text-sm font-bold text-white">
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </div>
      </div>
      <div className="fixed inset-0 pointer-events-none border-[3px] border-[#4ecdc4]/30" />
    </div>
  );
};

export const Route = createFileRoute('/auth/index copy')({ component: AdminLogin });
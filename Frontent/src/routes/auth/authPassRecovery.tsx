import { createFileRoute } from '@tanstack/react-router'

import React, { useState } from 'react';

const ResetPasswordPage: React.FC = () => {
  const [userId, setUserId] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Reset request for:', { userId, email });
  };

  return (
    <div className="min-h-screen w-full bg-[#0B0E1B] flex items-center justify-center p-4 font-sans">
      {/* Background Decorative Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-900/20 blur-[120px] rounded-full pointer-events-none" />

      {/* Main Card */}
      <div className="relative w-full max-w-[480px] bg-[#1A1D2E]/80 backdrop-blur-xl border border-white/5 rounded-[32px] p-8 md:p-12 shadow-2xl">
        
        {/* Logo Section */}
        <div className="flex flex-col items-center mb-10">
          <div className="relative w-40 h-40 mb-4">
            {/* Using a placeholder for the shield logo from the image */}
            <img 
              src="/logo.png" 
              alt="STG Shield" 
              className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(34,197,94,0.3)]"
            />
          </div>
          
          {/* Metallic Typography Effect */}
          <h1 className="text-3xl md:text-4xl font-black text-center tracking-tight uppercase italic text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-300 to-slate-500 drop-shadow-md"
              style={{ WebkitTextStroke: '1px rgba(255,255,255,0.1)' }}>
            Sun Trade Global
          </h1>
        </div>

        {/* Form Header */}
        <div className="text-center mb-8">
          <h2 className="text-white text-xl font-bold mb-2">Reset Password</h2>
          <p className="text-slate-400 text-sm">Enter your details to reset your password</p>
          <div className="w-12 h-1 bg-indigo-600 mx-auto mt-3 rounded-full shadow-[0_0_8px_#4f46e5]" />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* User ID Input */}
          <div className="space-y-2">
            <label className="block text-slate-200 text-sm font-semibold ml-1">User ID</label>
            <input
              type="text"
              placeholder="Enter your User ID"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="w-full bg-[#252945] border border-white/5 rounded-xl px-5 py-4 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
            />
          </div>

          {/* Email Input */}
          <div className="space-y-2">
            <label className="block text-slate-200 text-sm font-semibold ml-1">Email Address</label>
            <input
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#252945] border border-white/5 rounded-xl px-5 py-4 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#6366f1] to-[#4f46e5] text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-500/20 hover:brightness-110 active:scale-[0.98] transition-all mt-4"
          >
            Reset Password
          </button>
        </form>

        {/* Footer */}
        <div className="mt-10 pt-6 border-t border-white/5 text-center">
          <p className="text-slate-400 text-sm">
            Remember your password?{' '}
            <a href="/auth" className="text-indigo-400 font-bold hover:text-indigo-300 transition-colors ml-1">
              Sign In
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export const Route = createFileRoute('/auth/authPassRecovery')({
  component: ResetPasswordPage,
})


import { createFileRoute } from '@tanstack/react-router'
import React, { useState } from 'react';
import { User, Mail, Phone, Lock, Globe, Users } from 'lucide-react';



const RegisterPage: React.FC = () => {
  const [formData, setFormData] = useState({
    sponsorId: '',
    sponsorName: '',
    fullName: '',
    email: '',
    phoneNumber: '',
    country: '',
    password: '',
    agreeToTerms: false
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData(prev => ({ ...prev, [name]: val }));
  };

  return (
    <div className="flex min-h-screen font-sans antialiased text-slate-900">
      {/* Left Side: Hero Image Section */}
      <div className="relative hidden w-1/2 lg:block">
        <img 
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80" 
          alt="Laptop background" 
          className="absolute inset-0 object-cover w-full h-full"
        />
        <div className="absolute inset-0 bg-indigo-900/60 backdrop-blur-sm flex flex-col justify-center px-20">
          <h1 className="text-6xl font-bold text-white mb-6 leading-tight">
            Start your <br /> journey today.
          </h1>
          <p className="text-xl text-indigo-100 max-w-md leading-relaxed">
            Join thousands of users managing their assets with our highly secure and optimized platform.
          </p>
        </div>
      </div>

      {/* Right Side: Form Section */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-8 bg-white overflow-y-auto">
        <div className="w-full max-w-2xl">
          {/* Logo */}
          <div className="mb-8">
            <div className="w-20 h-20 sm: w-24 h-24 flex items-center justify-center mb-4">
              <img 
              src="/logo.png" 
              alt="Sun Trade Global" 
              className="h-full w-full object-contain"
            />
            </div>
            
          </div>

          <h2 className="text-3xl font-bold mb-2">Create Account</h2>
          <p className="text-slate-500 mb-10 text-sm">Fill in the details below to get started.</p>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            {/* Sponsor Info Group */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-600">Sponsor ID *</label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    name="sponsorId"
                    placeholder="Sponsor ID"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-600">Sponsor Name *</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    name="sponsorName"
                    placeholder="Sponsor Name"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Personal Info Group */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-600">Full Name *</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-600">Email Address *</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Contact Group */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-600">Phone Number *</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="tel"
                    name="phoneNumber"
                    placeholder="Enter your mobile number"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-600">Country *</label>
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <select
                    name="country"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all appearance-none"
                  >
                    <option value="">Select Country</option>
                    <option value="us">United States</option>
                    <option value="uk">United Kingdom</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-slate-600">Password *</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                />
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-center space-x-2 py-2">
              <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
              <label className="text-sm text-slate-600">
                I agree to the <a href="#" className="text-indigo-600 hover:underline">Terms of Service</a> and <a href="#" className="text-indigo-600 hover:underline">Privacy Policy</a>.
              </label>
            </div>

            {/* Action Buttons */}
            <button className="w-full py-4 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
              Register Now
            </button>

            <div className="text-center space-y-4 pt-4">
              <p className="text-sm text-slate-500">
                Already have an account? <a href="/auth/" className="text-indigo-600 font-bold">Sign In</a>
              </p>
              <p className="text-xs text-slate-400">
                website: <a href="https://suntradeglobal.com" className="text-indigo-500 hover:underline">https://suntradeglobal.com/</a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export const Route = createFileRoute('/auth/register copy')({
  component: RegisterPage,
})

// export default RegisterPage;

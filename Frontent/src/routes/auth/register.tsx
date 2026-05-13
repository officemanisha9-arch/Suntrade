import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  User,
  Mail,
  Phone,
  Lock,
  Globe,
  Users,
  Eye,
  EyeOff
} from 'lucide-react';

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [countries, setCountries] = useState([]);

  useEffect(() => {
  fetchCountries();
}, []);

const fetchCountries = async () => {
  try {
    const response = await axios.get(
      "http://localhost:5000/api/auth/countries"
    );

    setCountries(response.data.countries);
  } catch (error) {
    console.log("COUNTRY ERROR =>", error);
  }
};

const fetchSponsor = async () => {
  try {
    const response = await axios.get(
      `http://localhost:5000/api/auth/sponsor/${formData.sponsorId}`
    );

    setFormData((prev) => ({
      ...prev,
      sponsorName: response.data.name
    }));
  } catch (error) {
    setFormData((prev) => ({
      ...prev,
      sponsorName: ""
    }));
  }
};

useEffect(() => {
  if (formData.sponsorId.length > 0) {
    fetchSponsor();
  } else {
    setFormData((prev) => ({
      ...prev,
      sponsorName: "",
    }));
  }
});
  const [showPassword, setShowPassword] = useState(false);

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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    const val =
      type === 'checkbox'
        ? (e.target as HTMLInputElement).checked
        : value;

    setFormData((prev) => ({
      ...prev,
      [name]: val
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.agreeToTerms) {
      alert('Please accept Terms & Conditions');
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
  "http://localhost:5000/api/auth/register",
  {
    sponsorId: formData.sponsorId,
    fullName: formData.fullName,
    email: formData.email,
    phone: formData.phoneNumber,
    country: formData.country,
    password: formData.password,
  }
);

      alert(response.data.message);

      navigate({
        to: '/auth/success',
        search: {
          userId: response.data.userId
        }
      });
    } catch (error: any) {
  console.log("FULL ERROR =>", error);

  alert(
    error?.response?.data?.message ||
    error?.message ||
    "Registration failed"
  );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen font-sans antialiased text-slate-900">
      {/* LEFT */}
      <div className="relative hidden lg:flex lg:w-1/2 xl:w-2/5">
        <img
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80"
          alt="Laptop background"
          className="absolute inset-0 object-cover w-full h-full"
        />

        <div className="absolute inset-0 bg-indigo-900/60 backdrop-blur-sm flex flex-col justify-center px-8 lg:px-12 xl:px-20">
          <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
            Start your <br /> journey today.
          </h1>

          <p className="text-lg text-indigo-100 max-w-md leading-relaxed">
            Join thousands of users managing their assets
            with our secure and optimized platform.
          </p>
        </div>
      </div>

      {/* RIGHT */}
      <div className="w-full lg:w-1/2 xl:w-3/5 flex flex-col items-center justify-center p-6 md:p-8 lg:p-10 bg-white overflow-y-auto">
        <div className="w-full max-w-2xl">
          {/* LOGO */}
          <div className="mb-8">
            <div className="w-24 h-24 flex items-center justify-center mb-4">
              <img
                src="/logo.png"
                alt="Sun Trade Global"
                className="h-full w-full object-contain"
              />
            </div>
          </div>

          <h2 className="text-4xl font-bold mb-2">
            Create Account
          </h2>

          <p className="text-slate-500 mb-10 text-sm">
            Fill in the details below to get started.
          </p>

          <form
            className="space-y-6"
            onSubmit={handleSubmit}
          >
            {/* Sponsor */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-600">
                  Sponsor ID *
                </label>

                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />

                  <input
                    type="text"
                    name="sponsorId"
                    value={formData.sponsorId}
                    onChange={handleChange}
                    placeholder="Sponsor ID"
                    required
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-600">
                  Sponsor Name
                </label>

                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />

                  <input
                    type="text"
                    name="sponsorName"
                    value={formData.sponsorName}
                    onChange={handleChange}
                    placeholder="Sponsor Name"
                    className="w-full pl-10 pr-4 py-3 bg-slate-100 border border-slate-200 rounded-lg focus:outline-none"
                    readOnly
                  />
                </div>
              </div>
            </div>

            {/* User */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-600">
                  Full Name *
                </label>

                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />

                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-600">
                  Email Address *
                </label>

                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-600">
                  Phone Number *
                </label>

                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />

                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="Enter your mobile number"
                    required
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-600">
                  Country *
                </label>

                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none z-10" />

                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all appearance-none"
                  >
                    <option value="">
  Select Country
</option>

{countries.map((country: any) => (
  <option
    key={country.country_id}
    value={country.country_id}
  >
    {country.countryName}
  </option>
))}
                  </select>
                </div>
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-slate-600">
                Password *
              </label>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />

                <input
                  type={
                    showPassword ? 'text' : 'password'
                  }
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4 text-slate-500" />
                  ) : (
                    <Eye className="w-4 h-4 text-slate-500" />
                  )}
                </button>
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start space-x-2 py-2">
              <input
                type="checkbox"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleChange}
                className="w-4 h-4 mt-1 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 shrink-0"
              />

              <label className="text-sm text-slate-600">
                I agree to the{' '}
                <a
                  href="#"
                  className="text-indigo-600 hover:underline"
                >
                  Terms of Service
                </a>{' '}
                and{' '}
                <a
                  href="#"
                  className="text-indigo-600 hover:underline"
                >
                  Privacy Policy
                </a>
                .
              </label>
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 disabled:opacity-70"
            >
              {loading
                ? 'Processing your request...'
                : 'Register Now'}
            </button>

            {loading && (
              <div className="text-center py-4">
                <h2 className="text-xl font-semibold text-indigo-600">
                  Processing your request!!!
                </h2>

                <p className="text-slate-500 mt-2">
                  Please do not press back or refresh!!!
                </p>
              </div>
            )}

            <div className="text-center space-y-4 pt-4">
              <p className="text-sm text-slate-500">
                Already have an account?{' '}
                <Link
                  to="/auth"
                  className="text-indigo-600 font-bold hover:underline"
                >
                  Sign In
                </Link>
              </p>

              <p className="text-xs text-slate-400">
                website:{' '}
                <a
                  href="https://suntradeglobal.com"
                  className="text-indigo-500 hover:underline"
                >
                  https://suntradeglobal.com/
                </a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export const Route = createFileRoute('/auth/register')({
  component: RegisterPage
});
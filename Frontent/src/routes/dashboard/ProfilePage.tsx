import { createFileRoute } from '@tanstack/react-router'
import React, { useEffect, useState } from 'react';
import { User, Lock, Key, ShieldCheck, ChevronRight } from 'lucide-react';

type TabType = 'profile' | 'login-password' | 'transaction-password';

const ProfilePage: React.FC = () => {
  
  const [activeTab, setActiveTab] = useState<TabType>('profile');
  const [profile, setProfile] = useState({
  name: '',
  user_id: '',
  phone: '',
  email_id: '',
  countryId: '',
  topupFlag: '',
});

useEffect(() => {
  fetchProfile();
}, []);

const fetchProfile = async () => {
  try {
    const user = JSON.parse(
      localStorage.getItem('user') || '{}'
    );

    const response = await fetch(
      `http://localhost:5000/api/profile/${user.userId}`
    );

    const data = await response.json();

    if (data.success) {
      setProfile(data.user);
    }
  } catch (error) {
    console.log(error);
  }
};
const handleChange = (
  e: React.ChangeEvent<HTMLInputElement>
) => {
  setProfile({
    ...profile,
    [e.target.name]: e.target.value,
  });
};
const updateProfile = async () => {
  try {
    const response = await fetch(
      'http://localhost:5000/api/profile/update',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: profile.user_id,
          name: profile.name,
          phone: profile.phone,
          email: profile.email_id,
          country: profile.countryId,
        }),
      }
    );

    const data = await response.json();

    alert(data.message);
  } catch (error) {
    console.log(error);
  }
};

  return (
    <div className="min-h-uto p-4 lg:p-8">
      {/* Breadcrumb Header */}
      <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 items-center justify-between">
        <h1 className="text-2xl font-bold text-blue-600">User Profile</h1>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>Home</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-blue-500">User Profile</span>
        </div>
      </div>

      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header Card with Banner & Avatar */}
        <div className="bg-white rounded-3xl shadow-sm overflow-hidden border border-blue-100">
          {/* Abstract Banner */}
          <div 
            className="h-32 md:h-48 w-full relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e40af 50%, #3b82f6 100%)' }}
          >
            {/* Simple abstract lines to mimic image */}
            <div className="absolute inset-0 opacity-30">
               <div className="absolute top-0 left-0 w-full h-full transform -skew-y-12 translate-y-10 border-t border-blue-400"></div>
               <div className="absolute top-0 left-0 w-full h-full transform -skew-y-12 translate-y-16 border-t border-blue-300"></div>
            </div>
          </div>

          {/* User Info Section */}
          <div className="px-6 pb-6 relative">
            <div className="flex flex-col md:flex-row items-center md:items-end -mt-12 md:-mt-16 gap-4">
              <div className="relative">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white bg-white overflow-hidden shadow-lg">
                  <img 
                    src="https://cdn.vectorstock.com/i/1000v/51/87/student-avatar-user-profile-icon-vector-47025187.jpg" 
                    alt="User Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="text-center md:text-left mb-2">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
        <h2 className="text-xl font-bold text-orange-500">
  {profile.name}
</h2>
                  <span className="px-3 py-0.5 rounded-full border border-blue-300 text-blue-500 text-xs font-semibold uppercase tracking-wider">
                   {profile.user_id}
                  </span>
                </div>
                <p className="text-green-500 font-medium text-sm flex items-center justify-center md:justify-start gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                 {profile.topupFlag == '1'
  ? 'Active'
  : 'Inactive'}
                </p>
              </div>
            </div>

            {/* Tab Navigation */}
           <div className="mt-8 border-t border-gray-100 pt-3">

  {/* Mobile + Tablet Scrollable Tabs */}
  <div className="w-full overflow-x-auto">
    <div className="grid grid-flow-col auto-cols-[minmax(100px,5fr)] sm:auto-cols-fr sm:grid-cols-3 sm:gap-2 min-w-max sm:min-w-0">

      <TabButton
        active={activeTab === "profile"}
        onClick={() => setActiveTab("profile")}
        icon={<User className="w-4 h-4" />}
        label="My Profile"
      />

      <TabButton
        active={activeTab === "login-password"}
        onClick={() => setActiveTab("login-password")}
        icon={<Lock className="w-4 h-4" />}
        label="Change Login Password"
      />

      <TabButton
        active={activeTab === "transaction-password"}
        onClick={() => setActiveTab("transaction-password")}
        icon={<Key className="w-4 h-4" />}
        label="Change Transaction Password"
      />

    </div>
  </div>

</div>
          </div>
        </div>

        {/* Dynamic Form Content */}
        <div className="bg-[#EBF5FF] rounded-3xl p-6 md:p-10 border border-blue-100 shadow-sm transition-all duration-300">
          {activeTab === 'profile' && <MyProfileForm
  profile={profile}
  handleChange={handleChange}
  updateProfile={updateProfile}
/>}
          {activeTab === 'login-password' && <ChangePasswordForm title="Change Login Password" />}
          {activeTab === 'transaction-password' && (
            <ChangePasswordForm 
              title="Change Transaction Password" 
              description="This password is required for withdrawals and fund transfers." 
              buttonText="Update TRN Password"
            />
          )}
        </div>
      </div>
    </div>
  );
};

/* Sub-Components */

const TabButton: React.FC<{ active: boolean, onClick: () => void, icon: React.ReactNode, label: string }> = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-2 px-6 py-4 text-sm font-semibold transition-all relative
      ${active ? 'text-blue-600' : 'text-gray-500 hover:text-blue-400'}`}
  >
    {icon}
    {label}
    {active && (
      <div className="absolute bottom-0 left-6 right-6 h-1 bg-blue-500 rounded-t-full shadow-[0_-2px_10px_rgba(59,130,246,0.5)]"></div>
    )}
  </button>
);

const InputField: React.FC<{
  label: string
  required?: boolean
  placeholder?: string
  value?: string
  icon?: React.ReactNode
  name?: string
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement>
  ) => void
}> = ({
  label,
  required,
  placeholder,
  value,
  icon,
  name,
  onChange,
}) => (
  <div className="space-y-1.5 w-full">
    <label className="text-[13px] font-bold text-blue-500 uppercase tracking-wide">
      {label} {required && (
        <span className="text-red-500">*</span>
      )}
    </label>

    <div className="relative">
      {icon && (
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
          {icon}
        </div>
      )}

      <input
        type="text"
        value={value}
        name={name}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full bg-white border border-blue-200 rounded-xl px-4 ${
          icon ? 'pl-11' : ''
        } py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-400/20 focus:border-blue-400 transition-all text-gray-700 shadow-sm`}
      />
    </div>
  </div>
);

const MyProfileForm: React.FC<any> = ({
  profile,
  handleChange,
  updateProfile,
}) => (
  <div className="space-y-6">
    <h3 className="text-xl font-bold text-blue-600">
      My Profile
    </h3>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      <InputField
        label="Name"
        required
        name="name"
        value={profile.name}
        onChange={handleChange}
      />

      <InputField
        label="Mobile"
        required
        name="phone"
        value={profile.phone}
        onChange={handleChange}
      />

      <div className="md:col-span-2">
        <InputField
          label="Email ID"
          required
          name="email_id"
          value={profile.email_id}
          onChange={handleChange}
        />
      </div>

      <div className="md:col-span-2 space-y-1.5">
        <label className="text-[13px] font-bold text-blue-500 uppercase tracking-wide">
          Country
        </label>

        <input
          type="text"
          value={profile.countryId}
          name="countryId"
          onChange={handleChange}
          className="w-full bg-white border border-blue-200 rounded-xl px-4 py-3.5"
        />
      </div>
    </div>

    <button
      onClick={updateProfile}
      className="px-10 py-3 bg-blue-600 text-white font-semibold rounded-xl"
    >
      Update Profile
    </button>
  </div>
);

const ChangePasswordForm: React.FC<{ title: string, description?: string, buttonText?: string }> = ({ title, description, buttonText = "Update Password" }) => (
  <div className="space-y-6 animate-in fade-in duration-500">
    <div>
      <h3 className="text-xl font-bold text-blue-600">{title}</h3>
      {description && <p className="text-sm text-gray-500 mt-1">{description}</p>}
    </div>
    <div className="space-y-6">
      <InputField label={`Current ${title.includes('TRN') ? 'TRN' : 'Login'} Password`} required placeholder="Enter current password" />
      <InputField label={`New ${title.includes('TRN') ? 'TRN' : 'Login'} Password`} required placeholder="Enter new password" />
      <InputField label="Confirm New Password" required placeholder="Re-enter new password" />
    </div>
    <button className="px-10 py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-md hover:bg-blue-700 transition-all active:scale-95">
      {buttonText}
    </button>
  </div>
);

export const Route = createFileRoute('/dashboard/ProfilePage')({
  component: ProfilePage,
})
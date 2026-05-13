import { createFileRoute, Link } from '@tanstack/react-router'
import React, { useEffect, useState, useMemo } from 'react';
import { Eye, EyeOff, AlertTriangle, Check } from 'lucide-react';

const RegistrationSuccess: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showTxnPassword, setShowTxnPassword] = useState(false);

  // Increase node count for a richer constellation effect
  const [nodes, setNodes] = useState(() => 
    Array.from({ length: 25 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      vx: (Math.random() - 0.5) * 0.2, // velocity x
      vy: (Math.random() - 0.5) * 0.2, // velocity y
    }))
  );

  // Star dust (static small dots)
  const stars = useMemo(() => 
    Array.from({ length: 50 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 1 + 0.5,
    })), []
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setNodes((prev) =>
        prev.map((node) => {
          let newX = node.x + node.vx;
          let newY = node.y + node.vy;

          // Bounce off edges
          let newVx = node.vx;
          let newVy = node.vy;
          if (newX < 0 || newX > 100) newVx *= -1;
          if (newY < 0 || newY > 100) newVy *= -1;

          return {
            x: Math.max(0, Math.min(100, newX)),
            y: Math.max(0, Math.min(100, newY)),
            vx: newVx,
            vy: newVy,
          };
        })
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const accountDetails = {
    userId: 'ST801163',
    fullName: 'Zanthium',
    password: 'MyPassword123',
    transactionPassword: 'TxnPass456',
  };

  return (
    // Deep Navy Gradient Background
    <div className="min-h-screen w-full bg-gradient-to-br from-[#020420] via-[#0a0c2e] to-[#020420] flex items-center justify-center p-4 font-sans relative overflow-hidden">
      
      {/* Animated Constellation Background */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="w-full h-full opacity-60">
          {/* Static Stars */}
          {stars.map((star, i) => (
            <circle key={`star-${i}`} cx={`${star.x}%`} cy={`${star.y}%`} r={star.size} fill="white" className="opacity-20" />
          ))}

          {/* Dynamic Lines (Plexus Effect) */}
          {nodes.map((node, i) => 
            nodes.slice(i + 1).map((target, j) => {
              const dist = Math.sqrt(Math.pow(node.x - target.x, 2) + Math.pow(node.y - target.y, 2));
              if (dist < 20) { // Only draw line if nodes are close
                return (
                  <line
                    key={`line-${i}-${j}`}
                    x1={`${node.x}%`}
                    y1={`${node.y}%`}
                    x2={`${target.x}%`}
                    y2={`${target.y}%`}
                    stroke="rgba(99, 102, 241, 0.2)"
                    strokeWidth="0.5"
                  />
                );
              }
              return null;
            })
          )}

          {/* Glowing Nodes */}
          {nodes.map((node, i) => (
            <circle
              key={`node-${i}`}
              cx={`${node.x}%`}
              cy={`${node.y}%`}
              r="1.5"
              fill="#6366f1"
              className="drop-shadow-[0_0_8px_#6366f1]"
            />
          ))}
        </svg>
      </div>

      {/* Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/10 blur-[120px] rounded-full" />

      {/* Card UI */}
     <div className="relative w-full max-w-[460px] bg-[#0a0f25]/60 border border-white/10 rounded-[28px] p-8 md:p-10 shadow-2xl flex flex-col items-center">

        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-[#8b5cf6] text-3xl font-bold mb-1">
            Sun Trade Global
          </h1>
          <p className="text-slate-400 text-[11px] tracking-wider">
            Trading Platform
          </p>
        </div>

        {/* Success Icon */}
        <div className="mb-6">
          <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center border border-emerald-500/20">
            <div className="w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center">
              <Check className="text-[#111422] w-8 h-8 stroke-[3]" />
            </div>
          </div>
        </div>

        <h2 className="text-white text-2xl font-bold mb-1">
          Registration Successful
        </h2>
        <p className="text-slate-400 text-sm mb-6">
          Welcome to Sun Trade Global
        </p>

        <div className="w-12 h-[2px] bg-[#8b5cf6] mb-8 rounded-full" />

        {/* Success Alert */}
        <div className="w-full bg-[#162a2d] border-l-[3px] border-emerald-500 rounded-lg p-4 mb-8">
          <p className="text-slate-200 text-[13px] text-center leading-relaxed">
            Your account has been created successfully. Please save your credentials securely.
          </p>
        </div>

        {/* Account Details */}
        <div className="w-full bg-[#181c2e] border border-white/5 rounded-2xl p-6 space-y-5 mb-8">
          <h3 className="text-[#a855f7] text-sm font-bold uppercase tracking-wide">
            Your Account Details
          </h3>

          {/* User ID */}
          <div>
            <label className="block text-slate-300 text-xs mb-1">
              User ID
            </label>
            <div className="bg-[#1f243d] rounded-lg px-4 py-3 text-white text-sm">
              {accountDetails.userId}
            </div>
          </div>

          {/* Full Name */}
          <div>
            <label className="block text-slate-300 text-xs mb-1">
              Full Name
            </label>
            <div className="bg-[#1f243d] rounded-lg px-4 py-3 text-white text-sm">
              {accountDetails.fullName}
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-slate-300 text-xs mb-1">
              Password
            </label>

            <div className="relative">
              <div className="bg-[#1f243d] rounded-lg px-4 py-3 text-white text-sm pr-10">
                {showPassword
                  ? accountDetails.password
                  : '••••••••'}
              </div>

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Transaction Password */}
          <div>
            <label className="block text-slate-300 text-xs mb-1">
              Transaction Password
            </label>

            <div className="relative">
              <div className="bg-[#1f243d] rounded-lg px-4 py-3 text-white text-sm pr-10">
                {showTxnPassword
                  ? accountDetails.transactionPassword
                  : '••••••••'}
              </div>

              <button
                type="button"
                onClick={() =>
                  setShowTxnPassword(!showTxnPassword)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                {showTxnPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Important Note */}
        <div className="w-full bg-[#242129] border-l-[3px] border-amber-500 rounded-lg p-5 mb-8">
          <div className="flex items-center gap-2 mb-2 text-amber-500">
            <AlertTriangle className="w-4 h-4" />
            <h4 className="text-[11px] font-bold uppercase">
              Important Note
            </h4>
          </div>

          <p className="text-slate-300 text-[12px] leading-relaxed">
            Please save your credentials securely. We recommend changing your password after first login.
          </p>
        </div>

        {/* Button */}
        <Link to="/auth" className="w-full">
          <button className="w-full bg-[#6366f1] hover:bg-[#4f46e5] text-white font-bold py-4 rounded-xl transition-all">
            Sign In to Your Account
          </button>
        </Link>
      </div>
    </div>
  );
};

export const Route = createFileRoute('/auth/authRegisterSuccess')({
  component: RegistrationSuccess,
});
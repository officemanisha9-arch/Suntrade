import { createFileRoute } from '@tanstack/react-router'
import React, { useState } from 'react';
import { 
  CreditCard, 
  Wallet, 
  Lock, 
  ShieldCheck, 
  Eye, 
  EyeOff, 
  Clock, 
  Copy, 
  Save, 
  CheckCircle2 
} from 'lucide-react';

interface SavedAddress {
  id: number;
  currency: string;
  address: string;
}

const AddWalletAddress: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  // Mock data for the table
  const savedAddresses: SavedAddress[] = [
    { id: 1, currency: 'USDT TRC20', address: 'TX6aGDuTMukJnnXMv8RXYf45bBzwtEiqJw' }
  ];

  const handleCopy = (text: string, id: number) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
  <div className="w-full min-h-screen p-3 sm:p-4 md:p-6 lg:p-8 font-sans">
  <div className="max-w-7xl mx-auto bg-[#F0F7FF]/50 border border-cyan-200 rounded-2xl sm:rounded-3xl lg:rounded-[2rem] p-4 sm:p-6 shadow-sm">

    {/* Header */}
    <div className="flex flex-col sm:flex-row items-center justify-center gap-2 mb-6 sm:mb-8 text-center">
      <CreditCard className="w-6 h-6 text-blue-500 shrink-0" />
      <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-orange-500">
        Add Wallet Address
      </h1>
    </div>

    {/* Add New Address Card */}
    <div className="bg-white rounded-2xl sm:rounded-3xl border border-blue-100 shadow-sm overflow-hidden mb-6 sm:mb-8">

      <div className="px-4 sm:px-6 py-4 border-b border-gray-50 flex flex-col sm:flex-row gap-2 sm:gap-0 justify-between sm:items-center">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-400"></div>

          <h2 className="text-[12px] sm:text-[13px] font-bold text-blue-400 uppercase tracking-wider">
            Add New Address
          </h2>
        </div>

        <span className="text-[10px] font-bold text-blue-400 border border-blue-100 px-2 py-0.5 rounded-md italic w-fit">
          Secured
        </span>
      </div>

      <div className="p-4 sm:p-6 lg:p-8">

        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">

          {/* Currency */}
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-blue-800/70 uppercase">
              Select Currency *
            </label>

            <div className="relative">
              <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />

              <select className="w-full bg-white border border-blue-200 rounded-xl pl-11 pr-10 py-3 text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400/20 appearance-none">
                <option>Select currency...</option>
                <option>USDT TRC20</option>
                <option>USDT ERC20</option>
                <option>BTC</option>
              </select>

              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <div className="border-l border-t border-gray-400 w-1.5 h-1.5 rotate-[225deg]"></div>
              </div>
            </div>
          </div>

          {/* Wallet */}
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-blue-800/70 uppercase">
              Wallet Address *
            </label>

            <div className="relative">
              <Wallet className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />

              <input
                type="text"
                placeholder="0x... or bc1q..."
                className="w-full bg-white border border-blue-200 rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400/20"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-blue-800/70 uppercase">
              Transaction Password *
            </label>

            <div className="relative">
              <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter transaction password"
                className="w-full bg-white border border-blue-200 rounded-xl pl-11 pr-12 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400/20"
              />

              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

        </div>

        {/* OTP */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-end">

          <div className="space-y-2">
            <label className="text-[11px] font-bold text-blue-800/70 uppercase">
              Email Verification *
            </label>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-orange-400" />

              <input
                type="text"
                placeholder="Verification Code"
                className="w-full bg-white border border-blue-400 rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400/20"
              />
            </div>
          </div>

          <button className="w-full h-[46px] bg-gradient-to-r from-blue-800 to-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-200">
            Send OTP
          </button>

        </div>

        {/* Save */}
        <div className="mt-6 sm:mt-10 flex justify-center sm:justify-end">
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#337AB7] hover:bg-[#286090] text-white px-6 py-3 rounded-xl text-sm font-bold shadow-md">
            <Save className="w-4 h-4" />
            SAVE ADDRESS
          </button>
        </div>

      </div>
    </div>

    {/* Saved Addresses */}
    <div className="bg-white rounded-2xl sm:rounded-3xl border border-blue-100 shadow-sm overflow-hidden">

      <div className="px-4 sm:px-6 py-4 border-b border-gray-50 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-green-400"></div>

        <h2 className="text-[12px] sm:text-[13px] font-bold text-blue-400 uppercase tracking-wider">
          Saved Addresses
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-[700px] w-full">

          <thead>
            <tr className="bg-[#EBF5FF] text-left text-[11px] font-bold text-blue-800/60 uppercase tracking-wider">
              <th className="px-4 sm:px-6 py-4 border-r border-blue-100 w-16">
                #
              </th>
              <th className="px-4 sm:px-6 py-4 border-r border-blue-100">
                Currency
              </th>
              <th className="px-4 sm:px-6 py-4">
                Wallet Address
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-blue-50">
            {savedAddresses.map((item) => (
              <tr key={item.id} className="text-sm text-gray-600">

                <td className="px-4 sm:px-6 py-4 border-r border-blue-50">
                  <div className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg text-xs font-medium text-gray-400">
                    {item.id}
                  </div>
                </td>

                <td className="px-4 sm:px-6 py-4 border-r border-blue-50">
                  <span className="bg-[#F0FDF4] text-[#22C55E] border border-green-100 px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]"></span>
                    {item.currency}
                  </span>
                </td>

                <td className="px-4 sm:px-6 py-4">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <span className="font-mono text-gray-500 break-all text-xs sm:text-sm">
                      {item.address}
                    </span>

                    <button
                      onClick={() => handleCopy(item.address, item.id)}
                      className="w-fit flex items-center gap-1 text-[10px] font-bold text-gray-500 border border-gray-200 px-2 py-1 rounded-md hover:bg-gray-50"
                    >
                      {copiedId === item.id ? (
                        <CheckCircle2 className="w-3 h-3 text-green-500" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}

                      {copiedId === item.id ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>

  </div>
</div>
  );
};

export const Route = createFileRoute('/dashboard/AddWalletAddress')({
  component: AddWalletAddress,
})
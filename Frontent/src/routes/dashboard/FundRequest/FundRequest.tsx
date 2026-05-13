import { createFileRoute, Link } from '@tanstack/react-router';
import React, { useState } from 'react';

interface LedgerEntry {
  id: number;
  userId: string;
  name: string;
  amount: number;
  orderId: string;
  address: string;
  payCurrency: string;
  payAmount: string;
  status: 'WAITING' | 'FINISHED';
}

interface PaymentProtocol {
  id: string;
  name: string;
  walletAddress: string;
  qrCode: string;
}

const SecureFunding: React.FC = () => {
  const [depositType, setDepositType] = useState<'on-chain' | 'off-chain'>('on-chain');
  const [amount, setAmount] = useState<string>('');
  const [selectedProtocol, setSelectedProtocol] = useState<string>('');
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [pin, setPin] = useState<string>('');

  const paymentProtocols: PaymentProtocol[] = [
    {
      id: 'USDT_BEP20',
      name: 'USDT BEP20',
      walletAddress: '0xB7DeC26b41bE70749941ed3EF8CC6d7369aA1369',
      qrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=0xB7DeC26b41bE70749941ed3EF8CC6d7369aA1369'
    },
    {
      id: 'USDT_TRC20',
      name: 'USDT TRC20',
      walletAddress: 'TXyZ9K8pQ3mN4rL5sW7vH6jF2gD1cB8aE9',
      qrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=TXyZ9K8pQ3mN4rL5sW7vH6jF2gD1cB8aE9'
    }
  ];

  const selectedProtocolData = paymentProtocols.find(p => p.id === selectedProtocol);

  const ledgerData: LedgerEntry[] = [
    {
      id: 1,
      userId: 'ST292528',
      name: 'Sun Trade Global',
      amount: 500.00,
      orderId: 'ST17773376632AF7266',
      address: '0xc4856695...',
      payCurrency: 'USDTBSC',
      payAmount: 'USDTBSC',
      status: 'WAITING'
    },
    {
      id: 2,
      userId: 'ST292528',
      name: 'Sun Trade Global',
      amount: 10.00,
      orderId: 'ST17770193562AF8210',
      address: '0x3b950840...',
      payCurrency: 'USDTBSC',
      payAmount: 'USDTBSC',
      status: 'FINISHED'
    },
  ];

  return (
    <div className="min-h-auto bg-[#] p-4 lg:p-10 font-sans">

      {/* Header */}
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-[#4DD3E0] drop-shadow-sm">Secure Funding</h1>
        <p className="text-gray-500 mt-2 text-sm font-medium">Initiate capital transfers to your operational wallet.</p>
      </header>

      {/* Deposit Type Switcher */}
      <div className="bg-[#E1F9FF] border border-[#BCEBFA] rounded-xl p-3 sm:p-4 mb-6 sm:mb-10 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => setDepositType('on-chain')}
            className={`w-full sm:w-auto px-4 sm:px-6 py-2.5 rounded-lg font-bold text-sm sm:text-base transition-all duration-200 ${
              depositType === 'on-chain'
                ? 'bg-[#3ABEF9] text-white shadow-md'
                : 'text-gray-600 hover:bg-white/60'
            }`}
          >
            On Chain Deposit
          </button>

          <button
            onClick={() => setDepositType('off-chain')}
            className={`w-full sm:w-auto px-4 sm:px-6 py-2.5 rounded-lg font-bold text-sm sm:text-base transition-all duration-200 ${
              depositType === 'off-chain'
                ? 'bg-black text-white shadow-md'
                : 'text-gray-600 hover:bg-white/60'
            }`}
          >
            Off Chain Deposit
          </button>
        </div>
      </div>

      {/* ── ON-CHAIN ── */}
      {depositType === 'on-chain' && (
        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* Form Card */}
          <div className="w-full lg:w-[400px] shrink-0 bg-white rounded-3xl p-8 border border-blue-200 shadow-[0_10px_30px_-15px_rgba(59,130,246,0.2)] ring-1 ring-blue-50">
            <h2 className="text-[#FF8A00] font-bold text-lg mb-6">New Deposit</h2>

            <div className="space-y-5">
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">User ID</label>
                <input
                  type="text"
                  value="ST292528"
                  readOnly
                  className="w-full bg-[#F5F8FA] border border-gray-300 rounded-xl px-4 py-3.5 text-gray-700 font-medium focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">User Name</label>
                <input
                  type="text"
                  value="Sun Trade Global"
                  readOnly
                  className="w-full bg-[#F5F8FA] border border-gray-300 rounded-xl px-4 py-3.5 text-gray-700 font-medium focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Amount ($)</label>
                <input
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-[#F5F8FA] border border-gray-300 rounded-xl px-4 py-3.5 text-gray-700 font-medium focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                />
              </div>

              <button className="w-full mt-4 py-4 bg-gradient-to-r from-[#00C2FF] to-[#6E6BFF] text-white font-bold rounded-xl shadow-lg hover:opacity-90 active:scale-[0.98] transition-all uppercase tracking-widest text-sm">
                Confirm Request
              </button>
            </div>
          </div>

          {/* Live Ledger */}
          <div className="flex-1 min-w-0 bg-white rounded-3xl p-4 sm:p-8 border border-blue-200 shadow-[0_10px_30px_-15px_rgba(59,130,246,0.2)]">
            <h2 className="text-[#FF8A00] font-bold text-lg mb-6 px-2 sm:px-0">Live Ledger</h2>

            <div className="w-full overflow-x-auto rounded-2xl scrollbar-thin scrollbar-thumb-blue-300 scrollbar-track-transparent">
              <table className="min-w-[1000px] w-full">
                <thead>
                  <tr className="bg-[#D9EFFF] text-[#555] text-[10px] font-bold uppercase whitespace-nowrap">
                    <th className="px-4 py-4 text-center w-12 border-r border-blue-200">#</th>
                    <th className="px-4 py-4 text-left border-r border-blue-200">UserId</th>
                    <th className="px-4 py-4 text-left border-r border-blue-200">Name</th>
                    <th className="px-4 py-4 text-left border-r border-blue-200">Add Amount</th>
                    <th className="px-4 py-4 text-left border-r border-blue-200">OrderId</th>
                    <th className="px-4 py-4 text-left border-r border-blue-200">Address</th>
                    <th className="px-4 py-4 text-left border-r border-blue-200">Pay Currency</th>
                    <th className="px-4 py-4 text-left border-r border-blue-200">Pay Amount</th>
                    <th className="px-4 py-4 text-left border-r border-blue-200">Pay Status</th>
                    <th className="px-4 py-4 text-left">Action</th>
                  </tr>
                </thead>

                <tbody className="text-[12px] text-gray-700 font-medium whitespace-nowrap">
                  {ledgerData.map((entry) => (
                    <tr
                      key={entry.id}
                      className="border-b border-gray-100 hover:bg-blue-50/30 transition-colors"
                    >
                      <td className="px-4 py-5 text-center border-r border-gray-50">{entry.id}</td>
                      <td className="px-4 py-5 border-r border-gray-50">{entry.userId}</td>
                      <td className="px-4 py-5 border-r border-gray-50">{entry.name}</td>
                      <td className="px-4 py-5 border-r border-gray-50">
                        <span className="bg-[#4ADE80] text-white px-3 py-1.5 rounded-lg font-bold inline-flex items-center gap-1 shadow-sm">
                          $ {entry.amount.toFixed(2)}
                        </span>
                      </td>
                      <td className="px-4 py-5 border-r border-gray-50 font-mono text-gray-400">{entry.orderId}</td>
                      <td className="px-4 py-5 border-r border-gray-50 font-mono text-gray-400">{entry.address}</td>
                      <td className="px-4 py-5 border-r border-gray-50 text-gray-500 font-bold uppercase">{entry.payCurrency || 'USDTBSC'}</td>
                      <td className="px-4 py-5 border-r border-gray-50 text-gray-500 font-bold">{entry.payAmount || '50.00'}</td>
                      <td className="px-4 py-5 border-r border-gray-50">
                        {entry.status === 'FINISHED' ? (
                          <span className="bg-[#28A745] text-white px-4 py-1.5 rounded-full font-bold uppercase text-[10px]">
                            Finished
                          </span>
                        ) : (
                          <span className="bg-white text-[#DDD] px-4 py-1.5 rounded-full font-bold uppercase text-[10px] border border-gray-100 shadow-sm">
                            Waiting
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-5">
                        <div className="flex items-center gap-3">
                          <Link
                            to="/dashboard/FundRequest/$orderId"
                            params={{ orderId: entry.orderId }}
                            className="text-[#DDD] font-bold hover:text-blue-500 transition-colors"
                          >
                            More
                          </Link>
                          {entry.status !== 'FINISHED' && (
                            <button className="bg-[#DC3545] text-white px-4 py-1.5 rounded-full font-bold text-[10px] shadow-sm hover:bg-red-600 transition-colors">
                              Cancel
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* ── OFF-CHAIN ── */}
      {depositType === 'off-chain' && (
        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* Left Form */}
          <div className="w-full lg:w-[420px] shrink-0 bg-white rounded-3xl p-8 border border-blue-200 shadow-[0_10px_30px_-15px_rgba(59,130,246,0.2)]">
            <h2 className="text-[#FF8A00] font-bold text-lg mb-6">New Deposit</h2>

            <div className="space-y-5">
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Amount</label>
                <input
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-[#F5F8FA] border border-gray-300 rounded-xl px-4 py-3.5 text-gray-700 font-medium focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Payment Method</label>
                <select
                  value={selectedProtocol}
                  onChange={(e) => setSelectedProtocol(e.target.value)}
                  className="w-full bg-[#F5F8FA] border border-gray-300 rounded-xl px-4 py-3.5 text-gray-700 font-medium focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                >
                  <option value="">Select Protocol</option>
                  {paymentProtocols.map(protocol => (
                    <option key={protocol.id} value={protocol.id}>{protocol.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Receipt File</label>
                <input
                  type="file"
                  onChange={(e) => setReceiptFile(e.target.files?.[0] || null)}
                  className="w-full bg-[#F5F8FA] border border-gray-300 rounded-xl px-4 py-3 text-gray-700 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">PIN</label>
                <input
                  type="password"
                  placeholder="••••"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  className="w-full bg-[#F5F8FA] border border-gray-300 rounded-xl px-4 py-3.5 text-gray-700 font-medium focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                />
              </div>

              <button className="w-full py-4 bg-gradient-to-r from-[#00C2FF] to-[#6E6BFF] text-white font-bold rounded-xl uppercase tracking-wider shadow-lg hover:opacity-90 active:scale-[0.98] transition-all">
                Confirm Request
              </button>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex-1 min-w-0 flex flex-col gap-6">

            {/* QR / Instruction Box */}
            {!selectedProtocolData ? (
              <div className="bg-white rounded-3xl p-8 border border-blue-100 shadow-[0_10px_30px_-15px_rgba(59,130,246,0.2)] min-h-[400px] flex items-center justify-center text-center">
                <div>
                  <div className="w-12 h-12 mx-auto mb-4 bg-orange-100 rounded-full flex items-center justify-center">
                    <span className="text-orange-500 text-2xl font-bold">ⓘ</span>
                  </div>
                  <p className="text-orange-500 text-sm sm:text-lg font-medium max-w-md">
                    Select a payment protocol to view transfer instructions and QR codes.
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-8 border border-blue-200 shadow-[0_10px_30px_-15px_rgba(59,130,246,0.2)]">
                {/* Protocol Badge */}
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-xl px-4 py-2 mb-6">
                  <span className="text-blue-600 font-bold text-sm">{selectedProtocolData.name}</span>
                </div>

                {/* QR Code Card */}
                <div className="bg-white border-2 border-blue-100 rounded-2xl p-6 mb-4">
                  {/* ✅ Fixed: was "gird grid-cols-3" → now "flex items-center gap-3" */}
                  <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white px-6 py-3 rounded-xl mb-4 flex items-center gap-3">
                    <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center shrink-0">
                      <span className="text-white font-bold text-sm">₮</span>
                    </div>
                    <span className="font-bold text-lg">USDT</span>
                    <span className="bg-gray-700 px-3 py-1 rounded-lg text-xs font-bold ml-auto">
                      {selectedProtocolData.name.includes('BEP20') ? 'BEP20' : 'TRC20'}
                    </span>
                  </div>

                  {/* QR Code — ✅ Fixed: consistent sizing on all screens */}
                  <div className="flex justify-center mb-4">
                    <img
                      src={selectedProtocolData.qrCode}
                      alt="QR Code"
                      className="w-48 h-48 sm:w-64 sm:h-64 border-4 border-gray-100 rounded-xl"
                    />
                  </div>

                  {/* Wallet Address */}
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center">
                    <p className="font-mono text-sm sm:text-base font-bold text-gray-800 break-all">
                      {selectedProtocolData.walletAddress}
                    </p>
                  </div>
                </div>

                {/* Copy Address */}
                <div className="bg-orange-50 border border-orange-200 rounded-xl px-4 py-3">
                  <p className="text-orange-600 text-xs font-medium text-center break-all">
                    {selectedProtocolData.walletAddress}
                  </p>
                </div>
              </div>
            )}

            {/* Live Ledger */}
            <div className="bg-white rounded-3xl p-4 sm:p-8 border border-blue-200 shadow-[0_10px_30px_-15px_rgba(59,130,246,0.2)]">
              <h2 className="text-[#FF8A00] font-bold text-lg mb-6">Live Ledger</h2>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[500px]">
                  <thead>
                    <tr className="bg-[#EAF5FF] text-[11px] uppercase text-gray-600 font-bold">
                      <th className="px-4 py-3 text-left">Asset</th>
                      <th className="px-4 py-3 text-left">Value</th>
                      <th className="px-4 py-3 text-left">Status</th>
                      <th className="px-4 py-3 text-left">Time</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr className="border-b border-gray-100">
                      <td className="px-4 py-4 font-medium text-gray-700">USDT</td>
                      <td className="px-4 py-4 font-bold text-gray-800">$500</td>
                      <td className="px-4 py-4">
                        <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold">
                          Pending
                        </span>
                      </td>
                      <td className="px-4 py-4 text-gray-600 text-sm">10:45 AM</td>
                    </tr>

                    <tr className="border-b border-gray-100">
                      <td className="px-4 py-4 font-medium text-gray-700">BTC</td>
                      <td className="px-4 py-4 font-bold text-gray-800">$1200</td>
                      <td className="px-4 py-4">
                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                          Approved
                        </span>
                      </td>
                      <td className="px-4 py-4 text-gray-600 text-sm">Yesterday</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export const Route = createFileRoute('/dashboard/FundRequest/FundRequest')({
  component: SecureFunding,
});
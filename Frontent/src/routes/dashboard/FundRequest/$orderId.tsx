import React from 'react';
import { createFileRoute } from '@tanstack/react-router';

const FundRequestSuccess: React.FC = () => {
  // Access the dynamic ID from the URL
  const { orderId } = Route.useParams();

  return (
   <div className="w-full min-h-screen bg-[#F0F7FF] flex items-center justify-center px-3 sm:px-4 md:px-6 py-6 sm:py-10">
  <div className="w-full max-w-lg bg-[#F8F9FA] rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100">

    {/* Header */}
    <div className="flex items-center gap-3 mb-5 sm:mb-6">
      <div className="w-1.5 h-7 sm:h-8 bg-green-800 rounded-full shrink-0"></div>

      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-black leading-tight">
        Fund Request
      </h2>
    </div>

    {/* Request ID */}
    <div className="bg-[#D1FADF] inline-block max-w-full px-3 sm:px-4 py-2 rounded-lg mb-5 sm:mb-6">
      <p className="text-[#027A48] font-bold text-xs sm:text-sm break-all">
        Request Id -: {orderId}
      </p>
    </div>

    {/* Main Card */}
    <div className="bg-gradient-to-br from-[#5D5FEF] to-[#3B3DBB] rounded-2xl p-4 sm:p-6 md:p-8 text-white">

      <div className="space-y-4 sm:space-y-5">

        <p className="text-xs sm:text-sm md:text-base font-medium leading-relaxed">
          To pay, send exact amount of USDTBSC to the given address
        </p>

        <p className="text-base sm:text-lg md:text-xl font-bold">
          Amount : <span className="text-white">10</span> USDTBSC
        </p>

        <div className="pt-1 sm:pt-2">
          <span className="text-orange-300 font-bold text-sm sm:text-base">
            Payment Address -:{' '}
          </span>

          <span className="text-orange-400 font-bold text-sm sm:text-base break-all">
            Payment Expired
          </span>
        </div>

        {/* QR Section */}
        <div className="py-4 sm:py-6 flex flex-col items-center text-center">
          <p className="text-xs sm:text-sm font-bold mb-3 opacity-90">
            QR Code
          </p>

          <p className="text-red-400 font-extrabold text-lg sm:text-xl md:text-2xl tracking-wide">
            Payment Expired
          </p>
        </div>

        <p className="text-red-400 font-bold text-base sm:text-lg text-center sm:text-left">
          Payment Expired
        </p>

        {/* Notes */}
        <ul className="space-y-3 text-xs sm:text-sm md:text-base font-medium opacity-95 leading-relaxed">
          <li className="flex gap-2">
            <span>1.</span>
            <span>
              Fund will be deposited after Network confirmations.
            </span>
          </li>

          <li className="flex gap-2">
            <span>2.</span>
            <span>
              Wait for sometime to receive fund. If not received contact at{' '}
              <span className="text-orange-300 break-all">
                support@suntradeglobal.com
              </span>
            </span>
          </li>
        </ul>

      </div>
    </div>

  </div>
</div>
  );
};

// This defines the dynamic route: /dashboard/FundRequest/$orderId
export const Route = createFileRoute('/dashboard/FundRequest/$orderId')({
  component: FundRequestSuccess,
});
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { StatusBar } from '../App';

const Success: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="h-full flex flex-col relative bg-background-light dark:bg-background-dark">
      <StatusBar />
      
      <div className="px-6 flex-1 overflow-y-auto no-scrollbar pt-20 pb-32">
        <div className="flex flex-col items-center mt-4 mb-8 text-center animate-fade-in-up">
            <div className="relative mb-6">
                <div className="absolute inset-0 bg-green-400 rounded-full opacity-20 animate-pulse-slow"></div>
                <div className="relative w-20 h-20 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30">
                    <span className="material-icons-round text-white text-4xl">check_circle</span>
                </div>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Payment Successful!</h1>
            <p className="text-gray-500 text-sm max-w-[280px] leading-relaxed">
                We've received your payment. Your rider is being assigned.
            </p>
        </div>

        <div className="bg-white dark:bg-surface-dark rounded-3xl p-6 shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700 relative overflow-hidden">
            {/* Decorative Top Border */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/40 via-primary to-primary/40"></div>
            
            <div className="flex justify-between items-start mb-6 pb-4 border-b border-dashed border-gray-200 dark:border-gray-700">
                <div>
                    <p className="text-[10px] uppercase tracking-wider font-semibold text-gray-400 mb-1">Order ID</p>
                    <p className="text-sm font-bold text-gray-900 dark:text-white font-mono">#BTL-9284</p>
                </div>
                <div className="text-right">
                    <p className="text-[10px] uppercase tracking-wider font-semibold text-gray-400 mb-1">Date</p>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">Oct 24, 6:24 PM</p>
                </div>
            </div>

            <div className="space-y-5">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-2xl bg-yellow-50 dark:bg-yellow-900/10 flex items-center justify-center text-primary border border-yellow-100 dark:border-yellow-900/20">
                            <span className="material-icons-round text-xl">local_gas_station</span>
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-gray-900 dark:text-white">Petrol (Unleaded)</p>
                            <p className="text-xs text-gray-500">2.0 Liters</p>
                        </div>
                    </div>
                    <span className="font-bold text-gray-900 dark:text-white text-sm">रू 318.4</span>
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-900/10 flex items-center justify-center text-blue-500 border border-blue-100 dark:border-blue-900/20">
                            <span className="material-icons-round text-xl">two_wheeler</span>
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-gray-900 dark:text-white">Delivery Fee</p>
                            <p className="text-xs text-gray-500">Priority</p>
                        </div>
                    </div>
                    <span className="font-bold text-gray-900 dark:text-white text-sm">रू 49.00</span>
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-2xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-gray-500 border border-gray-100 dark:border-gray-700">
                            <span className="material-icons-round text-xl">receipt</span>
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-gray-900 dark:text-white">GST</p>
                            <p className="text-xs text-gray-500">5% Tax incl.</p>
                        </div>
                    </div>
                    <span className="font-bold text-gray-900 dark:text-white text-sm">रू 18.00</span>
                </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-700">
                <div className="flex justify-between items-end">
                    <div className="flex flex-col">
                        <span className="text-xs font-medium text-gray-500 mb-1">Total Paid</span>
                        <span className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">रू 386</span>
                    </div>
                    <div className="mb-1 flex items-center gap-2 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                         <span className="material-symbols-outlined text-gray-600 dark:text-gray-300">account_balance_wallet</span>
                        <span className="text-xs font-medium text-gray-600 dark:text-gray-300">Wallet</span>
                    </div>
                </div>
            </div>
        </div>

        <p className="text-center mt-6 text-xs text-gray-400">
            A copy of this receipt has been sent to your email.
        </p>
      </div>

      <div className="absolute bottom-0 left-0 right-0 px-6 pb-8 pt-6 bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark z-10">
        <button 
            onClick={() => navigate('/tracking')}
            className="w-full bg-primary active:bg-yellow-500 text-gray-900 font-bold py-4 rounded-2xl shadow-lg shadow-yellow-200/50 dark:shadow-none mb-3 flex items-center justify-center gap-2 transition-transform transform active:scale-[0.98]"
        >
            <span>Track Your Rider</span>
            <span className="material-icons-round text-lg">arrow_forward</span>
        </button>
        <button className="w-full bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 font-semibold py-4 rounded-2xl flex items-center justify-center gap-2 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800">
            <span className="material-icons-round text-lg">download</span>
            <span>Download PDF</span>
        </button>
      </div>
    </div>
  );
};

export default Success;
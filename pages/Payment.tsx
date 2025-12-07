import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { StatusBar } from '../App';

const Payment: React.FC = () => {
  const navigate = useNavigate();
  const [method, setMethod] = useState('wallet');

  return (
    <div className="h-full flex flex-col relative bg-background-light dark:bg-background-dark">
      <StatusBar />
      
      <div className="flex items-center gap-4 px-4 pt-12 mb-8">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-surface-dark shadow-sm hover:bg-gray-50 transition-colors border border-gray-100 dark:border-gray-700">
          <span className="material-icons-round text-gray-900 dark:text-white">arrow_back</span>
        </button>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Payment</h1>
      </div>

      <div className="px-6 flex-1 overflow-y-auto no-scrollbar">
        <div className="bg-primary w-full p-6 rounded-2xl mb-8 shadow-sm text-gray-900">
            <p className="text-sm font-medium opacity-80 mb-1 text-gray-800">Total Amount</p>
            <div className="text-3xl font-bold text-gray-900">रू 386</div>
        </div>

        <h2 className="text-sm font-medium text-gray-900 dark:text-white mb-4">Select Payment Method</h2>
        
        <div className="space-y-4 mb-8">
            <div className="relative group" onClick={() => setMethod('other')}>
                <label className={`flex items-center p-4 bg-white dark:bg-surface-dark border-2 rounded-xl cursor-pointer shadow-sm transition-all ${method === 'other' ? 'border-primary' : 'border-transparent dark:border-gray-800'}`}>
                    <input type="radio" name="payment_method" className="hidden peer" checked={method === 'other'} readOnly />
                    <div className="w-10 h-10 rounded-full bg-yellow-50 dark:bg-yellow-900/20 flex items-center justify-center mr-4 text-primary">
                        <span className="material-symbols-outlined text-primary">smartphone</span>
                    </div>
                    <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Other Wallet</h3>
                        <p className="text-xs text-gray-500 mt-0.5">Khalti, Esewa, ConnectIPS</p>
                    </div>
                    {method === 'other' && (
                        <div className="w-5 h-5 text-primary flex items-center justify-center">
                            <span className="material-icons-round text-xl">check_circle</span>
                        </div>
                    )}
                </label>
            </div>

            <div className="relative group" onClick={() => setMethod('wallet')}>
                <label className={`flex items-center p-4 bg-white dark:bg-surface-dark border-2 rounded-xl cursor-pointer shadow-sm transition-all ${method === 'wallet' ? 'border-primary' : 'border-transparent dark:border-gray-800'}`}>
                    <input type="radio" name="payment_method" className="hidden peer" checked={method === 'wallet'} readOnly />
                    <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mr-4">
                        <span className="material-symbols-outlined text-gray-500">account_balance_wallet</span>
                    </div>
                    <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Wallet</h3>
                        <p className="text-xs text-gray-500 mt-0.5">Balance: 1,250</p>
                    </div>
                    {method === 'wallet' && (
                         <div className="w-5 h-5 text-primary flex items-center justify-center">
                            <span className="material-icons-round text-xl">check_circle</span>
                        </div>
                    )}
                </label>
            </div>

            <div className="relative group" onClick={() => setMethod('card')}>
                 <label className={`flex items-center p-4 bg-white dark:bg-surface-dark border-2 rounded-xl cursor-pointer shadow-sm transition-all ${method === 'card' ? 'border-primary' : 'border-transparent dark:border-gray-800'}`}>
                    <input type="radio" name="payment_method" className="hidden peer" checked={method === 'card'} readOnly />
                    <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mr-4">
                        <span className="material-symbols-outlined text-gray-500">credit_card</span>
                    </div>
                    <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Card</h3>
                        <p className="text-xs text-gray-500 mt-0.5">Credit/Debit Card</p>
                    </div>
                    {method === 'card' && (
                         <div className="w-5 h-5 text-primary flex items-center justify-center">
                            <span className="material-icons-round text-xl">check_circle</span>
                        </div>
                    )}
                </label>
            </div>

            <div className="relative group" onClick={() => setMethod('cash')}>
                 <label className={`flex items-center p-4 bg-white dark:bg-surface-dark border-2 rounded-xl cursor-pointer shadow-sm transition-all ${method === 'cash' ? 'border-primary' : 'border-transparent dark:border-gray-800'}`}>
                    <input type="radio" name="payment_method" className="hidden peer" checked={method === 'cash'} readOnly />
                    <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mr-4">
                        <span className="material-symbols-outlined text-gray-500">payments</span>
                    </div>
                    <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Cash</h3>
                        <p className="text-xs text-gray-500 mt-0.5">Pay on Delivery</p>
                    </div>
                    {method === 'cash' && (
                         <div className="w-5 h-5 text-primary flex items-center justify-center">
                            <span className="material-icons-round text-xl">check_circle</span>
                        </div>
                    )}
                </label>
            </div>
        </div>
      </div>

      <div className="p-6 mt-auto bg-white dark:bg-background-dark">
        <button 
            onClick={() => navigate('/success')}
            className={`w-full font-semibold py-4 rounded-xl mb-4 transition-colors text-lg ${method ? 'bg-gray-900 text-white hover:bg-gray-800' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
        >
            Pay ₹386
        </button>
        <div className="flex items-center justify-center gap-1.5 text-xs text-gray-500">
            <span className="material-icons-round text-green-500 text-sm">lock</span>
            <span>Secure payment powered by Razorpay</span>
        </div>
      </div>
    </div>
  );
};

export default Payment;
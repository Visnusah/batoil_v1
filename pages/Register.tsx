import React from 'react';
import { useNavigate } from 'react-router-dom';
import { StatusBar } from '../App';

const Register: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="h-full flex flex-col relative bg-background-light dark:bg-background-dark">
      <StatusBar />
      
      <div className="flex-1 flex flex-col px-6 pt-20 pb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-gray-900 text-3xl font-bold">local_gas_station</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Batoil</h1>
        </div>
        
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-10 leading-relaxed">
          Emergency petrol delivery at your fingertips
        </p>

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Create Account</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Join us to get fuel delivered anywhere</p>
        </div>

        <div className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-900 dark:text-white block">Full Name</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <span className="material-icons-round text-gray-400 text-xl">person_outline</span>
              </div>
              <input className="w-full pl-10 pr-4 py-3 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-gray-900 dark:text-white placeholder-gray-400 text-sm shadow-sm" placeholder="Enter your full name" type="text" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-900 dark:text-white block">Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <span className="material-icons-round text-gray-400 text-lg">mail_outline</span>
              </div>
              <input className="w-full pl-10 pr-4 py-3 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-gray-900 dark:text-white placeholder-gray-400 text-sm shadow-sm" placeholder="your.email@example.com" type="email" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-900 dark:text-white block">Mobile Number</label>
            <div className="flex bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden shadow-sm focus-within:ring-2 focus-within:ring-primary focus-within:border-transparent transition-all">
              <div className="px-3 py-3 flex items-center border-r border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                <span className="text-gray-900 dark:text-white text-sm font-medium">+977</span>
              </div>
              <input className="flex-1 px-4 py-3 bg-transparent border-none outline-none text-gray-900 dark:text-white placeholder-gray-400 text-sm" placeholder="9876543210" type="tel" />
            </div>
          </div>

          <button onClick={() => navigate('/verify')} className="w-full bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-semibold py-3.5 rounded-xl mt-4 flex items-center justify-center gap-2 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
            <span>Create Account</span>
            <span className="material-icons-round text-lg">arrow_forward</span>
          </button>
        </div>

        <div className="relative flex py-6 items-center">
          <div className="flex-grow border-t border-gray-200 dark:border-gray-700"></div>
          <span className="flex-shrink-0 mx-4 text-gray-400 text-xs">or</span>
          <div className="flex-grow border-t border-gray-200 dark:border-gray-700"></div>
        </div>

        <div className="mt-auto pt-4 text-center">
          <p className="text-xs text-gray-500 leading-relaxed">
            By continuing, you agree to our 
            <a href="#" className="font-semibold underline decoration-1 underline-offset-2 hover:text-primary ml-1">Terms</a> & 
            <a href="#" className="font-semibold underline decoration-1 underline-offset-2 hover:text-primary ml-1">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
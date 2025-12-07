import React from 'react';
import { useNavigate } from 'react-router-dom';
import { StatusBar } from '../App';

const Login: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="h-full flex flex-col relative bg-background-light dark:bg-background-dark">
      <StatusBar />
      
      <div className="flex-1 flex flex-col px-6 pt-24 pb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-primary w-12 h-12 rounded-xl flex items-center justify-center text-gray-900">
            <span className="material-icons-round text-3xl">local_gas_station</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Batoil</h1>
        </div>
        
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-12">
          Emergency petrol delivery at your fingertips
        </p>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Welcome back</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Login to continue your journey
          </p>
        </div>

        <div className="w-full space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-900 dark:text-white">
              Mobile Number
            </label>
            <div className="flex rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark overflow-hidden focus-within:ring-2 focus-within:ring-primary focus-within:border-transparent transition-all shadow-sm">
              <div className="flex items-center px-4 border-r border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                <span className="text-gray-900 dark:text-white font-medium">+977</span>
              </div>
              <input 
                className="w-full border-none bg-transparent py-3.5 px-4 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-0 outline-none" 
                placeholder="9876543210" 
                type="tel" 
              />
            </div>
          </div>

          <button 
            onClick={() => navigate('/verify')}
            className="w-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 font-semibold py-4 rounded-xl transition-colors flex items-center justify-center gap-2 group"
          >
            Send OTP
            <span className="material-icons-round text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
        </div>

        <div className="relative my-8">
          <div aria-hidden="true" className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="bg-background-light dark:bg-background-dark px-4 text-sm text-gray-500">or</span>
          </div>
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-500">
            New to Batoil? 
            <button onClick={() => navigate('/register')} className="text-primary font-bold hover:underline ml-1">Create Account</button>
          </p>
        </div>

        <div className="mt-auto pt-8 text-center">
          <p className="text-xs text-gray-400 leading-relaxed">
            By continuing, you agree to our <a href="#" className="underline decoration-1 underline-offset-2 text-gray-700 dark:text-gray-300 font-medium">Terms</a> & 
            <br />
            <a href="#" className="underline decoration-1 underline-offset-2 text-gray-700 dark:text-gray-300 font-medium">Privacy Policy</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
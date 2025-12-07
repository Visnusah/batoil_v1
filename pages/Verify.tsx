import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { StatusBar } from '../App';

const Verify: React.FC = () => {
  const navigate = useNavigate();
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputs.current[0]?.focus();
  }, []);

  const handleInput = (e: React.FormEvent<HTMLInputElement>, index: number) => {
    const val = e.currentTarget.value;
    if (val.length === 1 && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !e.currentTarget.value && index > 0) {
      inputs.current[index - 1]?.focus();
    }
    if (e.key === 'Enter' && index === 5) {
        navigate('/home');
    }
  };

  return (
    <div className="h-full flex flex-col relative bg-background-light dark:bg-background-dark">
      <StatusBar />
      
      {/* Navbar */}
      <div className="flex items-center justify-between px-4 pt-12 pb-2">
        <button onClick={() => navigate(-1)} className="flex items-center justify-center w-10 h-10 -ml-2 rounded-full hover:bg-black/5 transition-colors">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h2 className="text-lg font-bold tracking-tight">Verification</h2>
        <div className="w-10"></div> 
      </div>

      <div className="flex-1 flex flex-col px-6 pt-6 pb-8">
        <div className="flex flex-col items-center space-y-4 mb-10">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-2">
            <span className="material-symbols-outlined text-primary text-[32px]">lock_open</span>
          </div>
          <h1 className="text-[28px] font-bold leading-tight text-center tracking-tight text-gray-900 dark:text-white">Enter Verification Code</h1>
          <p className="text-base text-center text-gray-500 max-w-xs mx-auto">
            We have sent a 6-digit code to <br/>
            <span className="font-semibold text-gray-900 dark:text-white">+1 555 123 4567</span>.
          </p>
        </div>

        <div className="flex justify-center mb-8 w-full">
          <fieldset className="flex gap-2 sm:gap-3 justify-center">
            {[0, 1, 2, 3, 4, 5].map((idx) => (
              <input
                key={idx}
                ref={el => inputs.current[idx] = el}
                type="text"
                maxLength={1}
                inputMode="numeric"
                className="flex h-14 w-10 sm:w-12 text-center text-2xl font-semibold bg-transparent border-b-2 border-gray-300 dark:border-gray-700 focus:border-primary focus:ring-0 focus:outline-none transition-all placeholder-transparent caret-primary text-gray-900 dark:text-white appearance-none"
                onInput={(e) => handleInput(e, idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
              />
            ))}
          </fieldset>
        </div>

        <div className="flex flex-col items-center justify-center space-y-2 mb-auto">
          <p className="text-sm font-medium text-gray-500">
            Didn't receive the code? 
            <button className="text-primary font-bold hover:underline ml-1">Resend OTP</button>
          </p>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/5 dark:bg-white/5">
            <span className="material-symbols-outlined text-[16px] text-gray-500">schedule</span>
            <span className="text-xs font-medium text-gray-500 tabular-nums">00:30</span>
          </div>
        </div>

        <button 
          onClick={() => navigate('/home')}
          className="w-full flex items-center justify-center bg-primary hover:bg-yellow-500 active:bg-yellow-600 text-gray-900 text-lg font-bold h-14 rounded-xl shadow-lg shadow-primary/20 transition-all transform active:scale-[0.98]"
        >
          Verify
        </button>
      </div>
    </div>
  );
};

export default Verify;
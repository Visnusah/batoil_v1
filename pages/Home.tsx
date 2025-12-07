import React from 'react';
import { useNavigate } from 'react-router-dom';
import { StatusBar } from '../App';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative h-full w-full bg-gray-200 flex flex-col font-display overflow-hidden">
      <StatusBar />
      
      {/* Map Background Layer */}
      <div className="absolute inset-0 z-0 w-full h-full bg-gray-300">
        <div 
            className="w-full h-full bg-cover bg-center grayscale opacity-80" 
            style={{ backgroundImage: "url('https://picsum.photos/800/1200')" }}
        ></div>
        
        {/* User Location Pulse */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="relative flex items-center justify-center">
             <div className="pulse-ring absolute w-6 h-6 rounded-full bg-primary/40"></div>
             <div className="w-4 h-4 bg-primary rounded-full border-2 border-white shadow-lg z-20"></div>
          </div>
          <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-white px-3 py-1 rounded-full shadow-md text-xs font-bold whitespace-nowrap z-30">
             You are here
          </div>
        </div>

        {/* Nearby Pump 1 */}
        <div className="absolute top-[30%] left-[20%] flex flex-col items-center z-10">
          <span className="material-symbols-outlined text-primary text-4xl drop-shadow-md">local_gas_station</span>
          <span className="bg-white text-[10px] px-2 py-0.5 rounded shadow font-bold mt-[-5px]">1.2km</span>
        </div>

         {/* Nearby Pump 2 */}
         <div className="absolute top-[45%] right-[15%] flex flex-col items-center z-10">
          <span className="material-symbols-outlined text-primary text-4xl drop-shadow-md">local_gas_station</span>
          <span className="bg-white text-[10px] px-2 py-0.5 rounded shadow font-bold mt-[-5px]">0.8km</span>
        </div>
      </div>

      {/* Header Overlay */}
      <div className="relative z-20 w-full pt-12 px-4">
        <div className="flex items-center justify-between mb-4">
            <button className="bg-white/90 backdrop-blur-md p-3 rounded-full shadow-sm flex items-center justify-center hover:bg-white transition-colors">
                <span className="material-symbols-outlined text-gray-800">menu</span>
            </button>
            
            <div className="flex items-center gap-2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-sm border border-white/20">
                <span className="material-symbols-outlined text-primary">two_wheeler</span>
                <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-wider font-bold opacity-60 leading-none">Active</span>
                    <span className="text-sm font-bold leading-none text-gray-900">Honda Shine</span>
                </div>
            </div>

            <button className="bg-white/90 backdrop-blur-md p-1 rounded-full shadow-sm flex items-center justify-center overflow-hidden hover:bg-white transition-colors">
                <img alt="User" class="w-10 h-10 rounded-full" src="https://picsum.photos/127/100" />
            </button>
        </div>

        <div className="inline-block bg-white/80 backdrop-blur-md px-4 py-2 rounded-lg shadow-sm">
            <h1 className="text-gray-900 text-sm font-medium flex items-center gap-2">
                <span>👋</span> Good Morning, Rider
            </h1>
        </div>
      </div>

      <div className="flex-1"></div>

      {/* Bottom Sheet */}
      <div className="relative z-30 w-full bg-background-light dark:bg-background-dark rounded-t-[32px] shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] pt-2 pb-8 px-6">
        <div className="w-full flex justify-center py-3">
            <div className="w-12 h-1.5 bg-gray-300 rounded-full"></div>
        </div>
        
        <div className="flex flex-col items-center text-center mt-2">
            <h2 className="text-gray-900 dark:text-white text-3xl font-extrabold tracking-tight mb-1">Out of Fuel?</h2>
            <p className="text-gray-500 text-sm font-medium mb-8">We'll get you moving again.</p>
            
            <div className="grid grid-cols-2 gap-4 w-full mb-8">
                <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col items-center justify-center">
                    <div className="flex items-center gap-1 text-primary mb-1">
                        <span className="material-symbols-outlined text-[20px]">schedule</span>
                    </div>
                    <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">ETA</span>
                    <span className="text-xl font-bold text-gray-900 dark:text-white">8 Mins</span>
                </div>
                <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col items-center justify-center">
                    <div className="flex items-center gap-1 text-primary mb-1">
                        <span className="material-symbols-outlined text-[20px]">payments</span>
                    </div>
                    <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">Est. Cost</span>
                    <span className="text-xl font-bold text-gray-900 dark:text-white">$15.00</span>
                </div>
            </div>

            <button 
                onClick={() => navigate('/request')}
                className="group relative w-full h-20 bg-primary hover:bg-yellow-400 active:scale-[0.98] transition-all duration-200 rounded-2xl flex items-center justify-between px-2 overflow-hidden shadow-lg shadow-primary/30"
            >
                <div className="h-16 w-16 bg-white/20 rounded-xl flex items-center justify-center text-gray-900 ml-1">
                    <span className="material-symbols-outlined text-3xl">local_gas_station</span>
                </div>
                <div className="flex flex-col items-start flex-1 px-4">
                    <span className="text-xl font-bold text-gray-900 leading-tight">Request Petrol</span>
                    <span className="text-xs font-semibold text-gray-900/70 uppercase tracking-wide">Emergency Delivery</span>
                </div>
                <div className="h-12 w-12 bg-black/5 rounded-full flex items-center justify-center mr-2 group-hover:bg-black/10 transition-colors">
                    <span className="material-symbols-outlined text-gray-900 text-2xl">arrow_forward</span>
                </div>
            </button>

            <p className="mt-6 text-xs text-gray-400 flex items-center justify-center gap-1">
                <span className="material-symbols-outlined text-[14px]">info</span>
                Pressing request shares your location with nearby riders.
            </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { StatusBar } from '../App';

const Tracking: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="h-full flex flex-col relative bg-background-light dark:bg-background-dark overflow-hidden">
      <StatusBar />
      
      {/* Map Area */}
      <div className="relative w-full flex-1 bg-gray-100 dark:bg-gray-800 overflow-hidden">
        {/* Map Grid Pattern */}
        <div className="absolute inset-0 opacity-10" 
             style={{
                 backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
                 backgroundSize: '40px 40px'
             }}>
        </div>

        {/* Back Button Overlay */}
        <button onClick={() => navigate('/home')} className="absolute top-12 left-4 z-30 w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md text-gray-900">
            <span className="material-icons-round">arrow_back</span>
        </button>

        {/* Top Floating Status Card */}
        <div className="absolute top-24 left-4 right-4 bg-white dark:bg-surface-dark rounded-xl shadow-lg p-4 z-20 border border-gray-100 dark:border-gray-700">
            <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="font-bold text-sm text-gray-900 dark:text-white">Delivery in Progress</span>
                </div>
                <div className="flex items-center text-primary font-bold text-xs bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded">
                    <span className="material-icons-round text-sm mr-1">schedule</span>
                    5 mins
                </div>
            </div>
            <div className="w-full bg-gray-100 dark:bg-gray-700 h-1.5 rounded-full overflow-hidden">
                <div className="bg-primary h-full rounded-full w-2/3 transition-all duration-1000"></div>
            </div>
        </div>

        {/* Simulated Path */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
            <path d="M 120 280 Q 200 400 300 500" fill="none" stroke="#FBC02D" strokeWidth="4" strokeDasharray="8 6" strokeLinecap="round" />
        </svg>

        {/* Rider Marker */}
        <div className="absolute top-[280px] left-[120px] transform -translate-x-1/2 -translate-y-1/2 z-20">
             <div className="w-10 h-10 bg-white dark:bg-surface-dark rounded-full shadow-lg border-2 border-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-xl">two_wheeler</span>
             </div>
             <div className="bg-white dark:bg-surface-dark px-2 py-0.5 rounded text-[10px] font-bold shadow absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-gray-900 dark:text-white">Abdul R.</div>
        </div>

        {/* User Marker */}
        <div className="absolute bottom-[200px] right-[75px] transform -translate-x-1/2 -translate-y-1/2 z-20">
             <div className="w-4 h-4 bg-gray-900 dark:bg-white rounded-full shadow-lg ring-4 ring-white/50 dark:ring-black/20"></div>
             <div className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-2 py-0.5 rounded text-[10px] font-bold shadow absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap">You</div>
        </div>
      </div>

      {/* Bottom Sheet */}
      <div className="relative bg-white dark:bg-surface-dark rounded-t-[32px] -mt-6 p-6 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-30 min-h-[380px]">
         {/* Drag Handle */}
         <div className="w-full flex justify-center pb-6">
            <div className="w-12 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
        </div>

        <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden border-2 border-white shadow-sm">
                <img src="https://picsum.photos/200" alt="Rider" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
                <div className="flex items-center justify-between">
                    <h2 className="font-bold text-lg text-gray-900 dark:text-white">Abdul R.</h2>
                     <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-[10px] px-1.5 py-0.5 rounded flex items-center font-bold border border-green-200 dark:border-green-800">
                        <span className="material-icons-round text-[10px] mr-0.5">star</span> 4.8
                    </span>
                </div>
                <div className="text-sm text-gray-500 font-medium mt-0.5">
                    Honda CD70 • <span className="text-gray-900 dark:text-white font-bold">ABC-123</span>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-[2fr_1fr] gap-3 mb-6">
            <button className="bg-primary hover:bg-yellow-400 text-gray-900 font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-yellow-200/50 dark:shadow-none">
                <span className="material-icons-round text-xl">call</span>
                Call Driver
            </button>
            <button className="bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-semibold py-3.5 px-4 rounded-xl flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                <span className="material-icons-round text-xl">chat_bubble</span>
            </button>
        </div>

        <div className="bg-gray-50 dark:bg-background-dark border border-gray-100 dark:border-gray-700 rounded-xl p-5 mb-6">
            <div className="flex justify-between items-center mb-3">
                 <h3 className="font-bold text-sm text-gray-900 dark:text-white">Order #2938</h3>
                 <span className="text-xs text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded">Paid</span>
            </div>
            
            <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                    <span className="text-gray-500">Fuel Type</span>
                    <span className="font-medium text-gray-900 dark:text-white">Petrol</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-500">Quantity</span>
                    <span className="font-medium text-gray-900 dark:text-white">2 Litres</span>
                </div>
            </div>
        </div>

        <button className="w-full flex items-center justify-center gap-2 text-red-500 hover:text-red-600 font-medium text-sm transition-colors py-2">
            Cancel Request
        </button>
      </div>
    </div>
  );
};

export default Tracking;
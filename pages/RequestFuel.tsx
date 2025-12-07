import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { StatusBar } from '../App';

const RequestFuel: React.FC = () => {
  const navigate = useNavigate();
  const [fuelType, setFuelType] = useState<'petrol' | 'diesel'>('petrol');
  const [quantity, setQuantity] = useState<number>(2);
  const [isPriceExpanded, setIsPriceExpanded] = useState(true);

  const pricePerLiter = 159.2;
  const deliveryFee = 49;
  const gst = 18;
  const total = (quantity * pricePerLiter) + deliveryFee + gst;

  return (
    <div className="h-full flex flex-col relative bg-background-light dark:bg-background-dark">
      <StatusBar />
      
      <div className="flex items-center px-4 pt-12 pb-4 gap-4">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 dark:bg-surface-dark hover:bg-gray-100 transition-colors shadow-sm border border-gray-100 dark:border-gray-700">
            <span className="material-icons-round text-gray-700 dark:text-white">arrow_back</span>
        </button>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Request Fuel</h1>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-24 pt-2 space-y-6">
        {/* Location Card */}
        <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center flex-shrink-0">
                <span className="material-icons-round text-orange-400 text-xl">location_on</span>
            </div>
            <div className="flex-1">
                <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Delivery Location</h3>
                    <button className="text-xs font-semibold text-primary hover:text-primary-dark transition-colors">Edit</button>
                </div>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    New Road, Kathmandu, Nepal<br/>560002
                </p>
            </div>
        </div>

        {/* Fuel Type */}
        <div>
            <h2 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Select Fuel Type</h2>
            <div className="grid grid-cols-2 gap-3">
                <button 
                    onClick={() => setFuelType('petrol')}
                    className={`relative flex flex-col items-center justify-center py-4 rounded-xl border-2 transition-all ${fuelType === 'petrol' ? 'border-primary bg-yellow-50/50 dark:bg-yellow-900/10' : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark'}`}
                >
                    <span className={`material-symbols-outlined text-2xl mb-1 ${fuelType === 'petrol' ? 'text-primary' : 'text-gray-400'}`}>local_gas_station</span>
                    <span className={`text-sm font-semibold ${fuelType === 'petrol' ? 'text-gray-900 dark:text-white' : 'text-gray-500'}`}>Petrol</span>
                </button>
                <button 
                     onClick={() => setFuelType('diesel')}
                     className={`relative flex flex-col items-center justify-center py-4 rounded-xl border-2 transition-all ${fuelType === 'diesel' ? 'border-primary bg-yellow-50/50 dark:bg-yellow-900/10' : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark'}`}
                >
                    <span className={`material-symbols-outlined text-2xl mb-1 ${fuelType === 'diesel' ? 'text-primary' : 'text-gray-400'}`}>water_drop</span>
                    <span className={`text-sm font-semibold ${fuelType === 'diesel' ? 'text-gray-900 dark:text-white' : 'text-gray-500'}`}>Diesel</span>
                </button>
            </div>
        </div>

        {/* Quantity */}
        <div>
            <h2 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Select Quantity (Litres)</h2>
            <div className="flex justify-between gap-2 mb-3">
                {[1, 2, 3, 5, 10].map(val => (
                    <button 
                        key={val}
                        onClick={() => setQuantity(val)}
                        className={`flex-1 h-12 rounded-xl text-sm font-semibold transition-all ${quantity === val ? 'bg-primary text-gray-900 shadow-md' : 'bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300'}`}
                    >
                        {val}L
                    </button>
                ))}
            </div>
            <div className="relative">
                <input 
                    className="w-full h-12 pl-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all font-medium" 
                    placeholder="Enter custom quantity" 
                    type="number" 
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
                />
            </div>
        </div>

        {/* Price Estimate */}
        <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 transition-all">
            <div className="flex justify-between items-center mb-2 cursor-pointer" onClick={() => setIsPriceExpanded(!isPriceExpanded)}>
                <h3 className="font-bold text-gray-900 dark:text-white text-base">Price Estimate</h3>
                <button className="text-primary hover:text-primary-dark">
                    <span className="material-icons-round text-xl">{isPriceExpanded ? 'remove' : 'add'}</span>
                </button>
            </div>
            
            {isPriceExpanded && (
                <div className="space-y-3 mb-4 mt-2 animate-fade-in">
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">{fuelType === 'petrol' ? 'Petrol' : 'Diesel'} ({quantity}L × रु {pricePerLiter})</span>
                        <span className="text-gray-500 font-medium">रु {(quantity * pricePerLiter).toFixed(1)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Delivery Fee</span>
                        <span className="text-gray-500 font-medium">रु {deliveryFee}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">GST (5%)</span>
                        <span className="text-gray-500 font-medium">रु {gst}</span>
                    </div>
                </div>
            )}
            
            <div className="h-px bg-gray-100 dark:bg-gray-700 w-full mb-4 mt-2"></div>
            <div className="flex justify-between items-center">
                <span className="font-bold text-gray-900 dark:text-white text-base">Total Amount</span>
                <span className="font-bold text-gray-900 dark:text-white text-xl">रु {total.toFixed(0)}</span>
            </div>
        </div>

        {/* Info Box */}
        <div className="bg-orange-50 dark:bg-orange-900/10 p-4 rounded-2xl flex gap-3 border border-orange-100 dark:border-orange-900/30">
            <span className="material-icons-round text-orange-500 text-lg mt-0.5">error_outline</span>
            <div>
                <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">Emergency Delivery</h4>
                <p className="text-xs text-gray-500 leading-relaxed">
                    Our rider will reach you in approximately 8-12 minutes with verified fuel
                </p>
            </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full bg-white dark:bg-surface-dark border-t border-gray-200 dark:border-gray-700 p-5 pb-8 sm:pb-5">
        <button 
            onClick={() => navigate('/payment')}
            className="w-full bg-primary hover:bg-yellow-400 text-gray-900 font-bold py-4 rounded-xl text-lg shadow-lg shadow-yellow-200/50 dark:shadow-none transition-all active:scale-[0.98]"
        >
            Confirm Request रु {total.toFixed(0)}
        </button>
      </div>
    </div>
  );
};

export default RequestFuel;
import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Verify from './pages/Verify';
import Home from './pages/Home';
import RequestFuel from './pages/RequestFuel';
import Payment from './pages/Payment';
import Success from './pages/Success';
import Tracking from './pages/Tracking';

const MobileWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen w-full flex justify-center bg-gray-100 font-sans">
      <div className="w-full max-w-[400px] bg-background-light dark:bg-background-dark min-h-screen relative shadow-2xl overflow-hidden sm:min-h-[850px] sm:h-[850px] sm:my-auto sm:rounded-[32px]">
        {children}
      </div>
    </div>
  );
};

// Component to mimic the status bar shown in screenshots
export const StatusBar: React.FC<{ light?: boolean }> = ({ light = false }) => {
  return (
    <div className={`absolute top-0 left-0 w-full px-6 py-3 flex justify-between items-center z-50 pointer-events-none ${light ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
      <span className="text-sm font-semibold tracking-wide">18:13</span>
      <div className="flex items-center gap-1.5">
        <span className="material-icons-round text-[18px]">signal_cellular_alt</span>
        <span className="material-icons-round text-[18px]">wifi</span>
        <span className="material-icons-round text-[18px] rotate-90">battery_full</span>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <HashRouter>
      <MobileWrapper>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/home" element={<Home />} />
          <Route path="/request" element={<RequestFuel />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/success" element={<Success />} />
          <Route path="/tracking" element={<Tracking />} />
        </Routes>
      </MobileWrapper>
    </HashRouter>
  );
};

export default App;
import React, { useState, useRef, useLayoutEffect, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { CramsAssistantWidget } from './components/CramsAssistantWidget';
import { Dashboard } from './pages/Dashboard';
import { RoomDetails } from './pages/RoomDetails';

export function AppContent() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedRoomNum, setSelectedRoomNum] = useState<string>('AB1-423');
  const scrollPosRef = useRef<number>(0);

  // Prevent browser's automatic scroll interference
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  const handleSelectRoom = (roomNumber: string) => {
    // Record exact current scroll position before opening room details
    const currentScrollY = window.scrollY || document.documentElement.scrollTop || window.pageYOffset || 0;
    scrollPosRef.current = currentScrollY;
    setSelectedRoomNum(roomNumber);
    setActiveTab('room-details');
    window.scrollTo(0, 0);
  };

  const handleQuickSearch = (query: string) => {
    if (activeTab === 'home') {
      const currentScrollY = window.scrollY || document.documentElement.scrollTop || window.pageYOffset || 0;
      scrollPosRef.current = currentScrollY;
    }
    setSelectedRoomNum(query);
    setActiveTab('room-details');
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    setActiveTab('home');
  };

  // Restore exact scroll position upon returning to home/results page
  useLayoutEffect(() => {
    if (activeTab === 'home' && scrollPosRef.current > 0) {
      const targetY = scrollPosRef.current;
      
      // Immediate scroll restoration
      window.scrollTo(0, targetY);

      // Frame-synced restoration to ensure browser layout has completely painted
      const raf1 = requestAnimationFrame(() => {
        window.scrollTo(0, targetY);
        const raf2 = requestAnimationFrame(() => {
          window.scrollTo(0, targetY);
        });
        return () => cancelAnimationFrame(raf2);
      });

      const timer = setTimeout(() => {
        window.scrollTo(0, targetY);
      }, 30);

      return () => {
        cancelAnimationFrame(raf1);
        clearTimeout(timer);
      };
    }
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-[#fffafa] dark:bg-[#140f12] text-slate-900 dark:text-slate-100 font-sans flex flex-col transition-colors duration-200">
      {/* Top Header */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onQuickSearch={handleQuickSearch} 
      />

      {/* Main Single Container (Dashboard preserved to keep search/filter results & scroll state) */}
      <div className="flex flex-1 max-w-7xl w-full mx-auto">
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 bg-transparent">
          <div className={activeTab === 'home' ? 'block' : 'hidden'}>
            <Dashboard onSelectRoom={handleSelectRoom} />
          </div>
          {activeTab === 'room-details' && (
            <RoomDetails 
              roomNumber={selectedRoomNum} 
              onBack={handleBackToHome} 
            />
          )}
        </main>
      </div>

      {/* Floating Chatbot Assistant Widget */}
      <CramsAssistantWidget />

      {/* Clean Footer */}
      <footer className="border-t border-[#f2c7c7]/60 dark:border-[#38262f] bg-white dark:bg-[#181316] py-4 text-center text-xs text-slate-600 dark:text-slate-400 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="flex items-center space-x-2">
            <span className="font-black text-slate-900 dark:text-white">CRAMS</span>
            <span>— College Room Availability & Monitoring System</span>
          </p>
          <div className="flex items-center space-x-3 text-[11px] text-slate-500 dark:text-slate-400">
            <div className="flex items-center space-x-1.5" title="Palette: #f2c7c7 #ffffff #cce7c9 #ffb7c5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#f2c7c7] border border-[#e2a6a6]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffffff] border border-slate-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#cce7c9] border border-[#b2dcb0]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffb7c5] border border-[#f08ea1]" />
            </div>
            <span>Real-Time Campus Timetable</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

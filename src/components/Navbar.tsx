import React, { useState } from 'react';
import { 
  Building2, 
  Search, 
  Home as HomeIcon,
  ArrowRight,
  Sun,
  Moon
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onQuickSearch?: (roomNumber: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, onQuickSearch }) => {
  const { mode, toggleTheme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    if (onQuickSearch) {
      onQuickSearch(searchQuery.trim().toUpperCase());
    } else {
      setActiveTab('home');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#f2c7c7]/60 dark:border-[#38262f] bg-white/95 dark:bg-[#181316]/95 backdrop-blur-md text-slate-900 dark:text-white transition-colors duration-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Left: Brand & Home Link */}
        <div className="flex items-center space-x-4">
          <button 
            type="button"
            className="flex items-center space-x-2.5 cursor-pointer shrink-0 group text-left" 
            onClick={() => setActiveTab('home')}
            title="Return to Home"
          >
            <div className="w-8 h-8 bg-[#ffb7c5] text-slate-900 rounded-lg flex items-center justify-center font-black text-base shadow-xs group-hover:scale-105 transition-transform border border-[#f2c7c7]">
              <Building2 className="w-4 h-4 text-slate-900" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tight text-slate-900 dark:text-white leading-none flex items-center gap-1.5">
                <span>CRAMS</span>
                <span className="w-2 h-2 rounded-full bg-[#ffb7c5]" />
              </span>
              <span className="text-[9px] uppercase font-bold text-slate-500 dark:text-[#f2c7c7] tracking-wider">
                Room Availability
              </span>
            </div>
          </button>

          {/* Only Home */}
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'home'
                ? 'bg-[#ffb7c5] text-slate-900 border border-[#e89ca9] shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-[#f2c7c7]/20 dark:hover:bg-[#ffb7c5]/10 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <HomeIcon className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>
        </div>

        {/* Center: Search Input Bar */}
        <form onSubmit={handleSearchSubmit} className="hidden sm:flex items-center flex-1 max-w-sm relative">
          <Search className="w-3.5 h-3.5 absolute left-3 text-slate-400 dark:text-[#f2c7c7]/70 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search room (e.g. AB1-423, CB-504)..."
            className="w-full pl-9 pr-8 py-1.5 bg-white dark:bg-[#221a1f] text-slate-900 dark:text-white border border-[#f2c7c7] dark:border-[#422933] rounded-lg text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#ffb7c5] placeholder-slate-400 dark:placeholder-slate-500 shadow-xs"
          />
          {searchQuery && (
            <button
              type="submit"
              className="absolute right-2 p-1 text-slate-500 dark:text-[#f2c7c7] hover:text-[#ffb7c5] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </form>

        {/* Right Section: Theme Toggle Only */}
        <div className="flex items-center space-x-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg border border-[#f2c7c7] dark:border-[#422933] bg-white dark:bg-[#221a1f] text-slate-800 dark:text-white hover:bg-[#f2c7c7]/30 dark:hover:bg-[#ffb7c5]/15 transition-all text-xs font-semibold shadow-xs cursor-pointer"
            title={`Switch to ${mode === 'light' ? 'Dark' : 'Light'} theme`}
            aria-label="Toggle theme"
          >
            {mode === 'light' ? (
              <>
                <Moon className="w-3.5 h-3.5 text-slate-700" />
                <span className="text-[11px] hidden sm:inline font-bold">Dark</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 text-[#ffb7c5]" />
                <span className="text-[11px] hidden sm:inline font-bold">Light</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

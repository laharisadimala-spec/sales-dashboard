import React from 'react';
import { Search, Bell, Moon, Sun, Menu } from 'lucide-react';
import { cn } from '../utils/cn';

const Navbar = ({ toggleDarkMode, isDarkMode, toggleSidebar }) => {
  return (
    <header className="sticky top-0 z-40 w-full px-6 py-4 flex items-center justify-between glass-card border-x-0 border-t-0 border-b border-slate-200/50 dark:border-slate-800/50">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors lg:hidden"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div className="relative group hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Search analytics..." 
            className="pl-10 pr-4 py-2 w-64 lg:w-96 rounded-xl bg-slate-100/50 dark:bg-slate-900/50 border border-transparent focus:border-primary-500/50 focus:bg-white dark:focus:bg-slate-800 outline-none transition-all duration-300 text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button 
          onClick={toggleDarkMode}
          className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all active:scale-90"
          title="Toggle Theme"
        >
          {isDarkMode ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-slate-600" />}
        </button>
        
        <button className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all relative">
          <Bell className="w-5 h-5 text-slate-600 dark:text-slate-400" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
        </button>

        <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-800 mx-2"></div>

        <button className="flex items-center gap-3 pl-2 pr-1 py-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
          <div className="hidden sm:block text-right">
            <p className="text-sm font-semibold">Alex Rivera</p>
            <p className="text-xs text-slate-500">Sales Manager</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-primary-400 to-purple-500 border-2 border-white dark:border-slate-800 shadow-sm overflow-hidden">
             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="avatar" />
          </div>
        </button>
      </div>
    </header>
  );
};

export default Navbar;

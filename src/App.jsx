import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import KPICard from './components/KPICard';
import MonthlySalesBarChart from './charts/MonthlySalesBarChart';
import RevenueGrowthLineChart from './charts/RevenueGrowthLineChart';
import ProductCategoriesPieChart from './charts/ProductCategoriesPieChart';
import RegionalSalesDoughnutChart from './charts/RegionalSalesDoughnutChart';
import ProfitTrendsAreaChart from './charts/ProfitTrendsAreaChart';
import { salesData } from './data/mockData';
import { Filter, Calendar, ChevronDown, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className={`min-h-screen flex ${isDarkMode ? 'dark' : ''}`}>
      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-500 ${isSidebarOpen ? 'ml-64' : 'ml-20'} flex flex-col`}>
        <Navbar 
          toggleDarkMode={toggleDarkMode} 
          isDarkMode={isDarkMode} 
          toggleSidebar={toggleSidebar} 
        />

        <div className="p-6 lg:p-10 space-y-8 max-w-[1600px] mx-auto w-full flex-1">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Sales Overview</h1>
              <p className="text-slate-500 mt-1">Welcome back, Alex! Here's what's happening today.</p>
            </div>
            
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl glass-card border-slate-200 dark:border-slate-800 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                <Calendar className="w-4 h-4 text-primary-500" />
                Last 30 Days
                <ChevronDown className="w-4 h-4" />
              </button>
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium shadow-lg shadow-primary-500/20 transition-all active:scale-95">
                <Filter className="w-4 h-4" />
                Filters
              </button>
              <button 
                onClick={() => {
                  setIsLoading(true);
                  setTimeout(() => setIsLoading(false), 1000);
                }}
                className="p-2.5 rounded-xl glass-card hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
              >
                <RefreshCw className={`w-5 h-5 text-slate-500 ${isLoading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col items-center justify-center min-h-[400px]"
              >
                <div className="relative w-20 h-20">
                  <div className="absolute inset-0 border-4 border-primary-500/20 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
                <p className="mt-4 text-slate-500 font-medium animate-pulse">Syncing your data...</p>
              </motion.div>
            ) : (
              <motion.div
                key="content"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
              >
                {/* KPI Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {salesData.kpis.map((kpi, index) => (
                    <KPICard key={index} {...kpi} index={index} />
                  ))}
                </div>

                {/* Main Charts Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <MonthlySalesBarChart index={0} />
                  </div>
                  <div>
                    <ProductCategoriesPieChart index={1} />
                  </div>
                </div>

                {/* Secondary Charts Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  <RevenueGrowthLineChart index={2} />
                  <RegionalSalesDoughnutChart index={3} />
                  <ProfitTrendsAreaChart index={4} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        {/* Footer */}
        <footer className="p-6 text-center text-slate-400 text-sm border-t border-slate-200/50 dark:border-slate-800/50">
          © 2024 Vantage Analytics. All rights reserved. Built with React & Chart.js.
        </footer>
      </main>
    </div>
  );
}

export default App;

import React from 'react';
import { 
  LayoutDashboard, 
  BarChart3, 
  PieChart, 
  TrendingUp, 
  Settings, 
  Users, 
  ShoppingCart, 
  HelpCircle,
  ChevronRight
} from 'lucide-react';
import { cn } from '../utils/cn';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: BarChart3, label: 'Sales' },
  { icon: ShoppingCart, label: 'Orders' },
  { icon: Users, label: 'Customers' },
  { icon: TrendingUp, label: 'Analytics' },
  { icon: PieChart, label: 'Reports' },
];

const secondaryItems = [
  { icon: Settings, label: 'Settings' },
  { icon: HelpCircle, label: 'Help Center' },
];

const Sidebar = ({ isOpen, toggleSidebar }) => {
  return (
    <aside 
      className={cn(
        "fixed left-0 top-0 h-full z-50 transition-all duration-500 glass-card border-r-0 border-y-0",
        isOpen ? "w-64" : "w-20"
      )}
    >
      <div className="flex flex-col h-full p-4">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center shadow-lg shadow-primary-500/30">
            <TrendingUp className="text-white w-6 h-6" />
          </div>
          {isOpen && (
            <span className="font-bold text-xl tracking-tight gradient-text">
              Vantage
            </span>
          )}
        </div>

        {/* Primary Menu */}
        <nav className="flex-1 space-y-2">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className={cn(
                "w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group",
                item.active 
                  ? "bg-primary-500/10 text-primary-600 dark:text-primary-400" 
                  : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-100"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5",
                item.active ? "text-primary-500" : "group-hover:scale-110 transition-transform"
              )} />
              {isOpen && (
                <div className="flex-1 flex items-center justify-between">
                  <span className="font-medium text-sm">{item.label}</span>
                  {item.active && <ChevronRight className="w-4 h-4" />}
                </div>
              )}
            </button>
          ))}
        </nav>

        {/* Secondary Menu */}
        <div className="mt-auto space-y-2 border-t border-slate-200 dark:border-slate-800 pt-4">
          {secondaryItems.map((item, index) => (
            <button
              key={index}
              className="w-full flex items-center gap-3 p-3 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-100 transition-all duration-200 group"
            >
              <item.icon className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              {isOpen && <span className="font-medium text-sm">{item.label}</span>}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

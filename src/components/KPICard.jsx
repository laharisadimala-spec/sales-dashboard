import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

const KPICard = ({ title, value, trend, color, index }) => {
  const isPositive = trend.startsWith('+');
  
  const colors = {
    blue: "from-blue-500 to-cyan-500 shadow-blue-500/20",
    purple: "from-purple-500 to-indigo-500 shadow-purple-500/20",
    orange: "from-orange-500 to-amber-500 shadow-orange-500/20",
    emerald: "from-emerald-500 to-teal-500 shadow-emerald-500/20",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="glass-card p-6 rounded-3xl relative overflow-hidden group hover:scale-[1.02] transition-all duration-300"
    >
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-4">
          <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">{title}</p>
          <div className={cn(
            "flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold",
            isPositive 
              ? "bg-emerald-500/10 text-emerald-600" 
              : "bg-red-500/10 text-red-600"
          )}>
            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {trend}
          </div>
        </div>
        <h3 className="text-3xl font-bold tracking-tight mb-1">{value}</h3>
        <p className="text-xs text-slate-400">Compared to last month</p>
      </div>

      {/* Decorative gradient blob */}
      <div className={cn(
        "absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br opacity-10 blur-3xl rounded-full group-hover:scale-150 transition-transform duration-700",
        colors[color]
      )}></div>
    </motion.div>
  );
};

export default KPICard;

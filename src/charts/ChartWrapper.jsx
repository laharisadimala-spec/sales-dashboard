import React, { useRef } from 'react';
import { Download, MoreVertical, Maximize2 } from 'lucide-react';
import { motion } from 'framer-motion';

const ChartWrapper = ({ title, children, index }) => {
  const chartRef = useRef(null);

  const exportAsPNG = () => {
    const canvas = chartRef.current?.querySelector('canvas');
    if (canvas) {
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `${title.toLowerCase().replace(/\s+/g, '-')}-chart.png`;
      link.href = url;
      link.click();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="glass-card p-6 rounded-3xl flex flex-col h-full group"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">{title}</h3>
          <p className="text-xs text-slate-400 mt-1">Real-time data updates</p>
        </div>
        <div className="flex items-center gap-1">
          <button 
            onClick={exportAsPNG}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-primary-500 transition-all active:scale-90"
            title="Export as PNG"
          >
            <Download className="w-4 h-4" />
          </button>
          <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition-all">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div ref={chartRef} className="flex-1 min-h-[250px] relative">
        {children}
      </div>
    </motion.div>
  );
};

export default ChartWrapper;

import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { salesData } from '../data/mockData';
import ChartWrapper from './ChartWrapper';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const RevenueGrowthLineChart = ({ index }) => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        grid: { color: 'rgba(148, 163, 184, 0.1)' },
        ticks: { color: '#94a3b8', font: { size: 11 } },
      },
      x: {
        grid: { display: false },
        ticks: { color: '#94a3b8', font: { size: 11 } },
      },
    },
    interaction: {
      intersect: false,
      mode: 'index',
    },
  };

  const data = {
    labels: salesData.revenueGrowth.labels,
    datasets: [
      {
        label: 'Annual Revenue',
        data: salesData.revenueGrowth.data,
        borderColor: '#0ea5e9',
        backgroundColor: '#0ea5e9',
        borderWidth: 4,
        pointBackgroundColor: '#fff',
        pointBorderColor: '#0ea5e9',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
        tension: 0.4,
      },
    ],
  };

  return (
    <ChartWrapper title="Revenue Growth" index={index}>
      <Line options={options} data={data} />
    </ChartWrapper>
  );
};

export default RevenueGrowthLineChart;

import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { salesData } from '../data/mockData';
import ChartWrapper from './ChartWrapper';

ChartJS.register(ArcElement, Tooltip, Legend);

const RegionalSalesDoughnutChart = ({ index }) => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true,
          font: { size: 12 },
          color: '#94a3b8',
        },
      },
    },
  };

  const data = {
    labels: salesData.regionalSales.labels,
    datasets: [
      {
        data: salesData.regionalSales.data,
        backgroundColor: [
          '#8b5cf6',
          '#3b82f6',
          '#14b8a6',
          '#f43f5e',
          '#f97316',
        ],
        borderWidth: 0,
        hoverOffset: 15,
        borderRadius: 5,
      },
    ],
  };

  return (
    <ChartWrapper title="Regional Sales" index={index}>
      <Doughnut options={options} data={data} />
    </ChartWrapper>
  );
};

export default RegionalSalesDoughnutChart;

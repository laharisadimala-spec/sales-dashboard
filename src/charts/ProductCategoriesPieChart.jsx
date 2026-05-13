import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import { salesData } from '../data/mockData';
import ChartWrapper from './ChartWrapper';

ChartJS.register(ArcElement, Tooltip, Legend);

const ProductCategoriesPieChart = ({ index }) => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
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
    labels: salesData.productCategories.labels,
    datasets: [
      {
        data: salesData.productCategories.data,
        backgroundColor: [
          '#6366f1',
          '#0ea5e9',
          '#f59e0b',
          '#ec4899',
          '#10b981',
        ],
        borderWidth: 0,
        hoverOffset: 15,
      },
    ],
  };

  return (
    <ChartWrapper title="Product Categories" index={index}>
      <Pie options={options} data={data} />
    </ChartWrapper>
  );
};

export default ProductCategoriesPieChart;

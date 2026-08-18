import React from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
} from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import { PieChart, BarChart, Shield, Layers } from 'lucide-react';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

export default function AnalyticsCharts({ stats }) {
  if (!stats) return null;

  // 1. Language Donut Data
  const langData = {
    labels: ['English', 'Hindi (हिंदी)', 'Telugu (తెలుగు)'],
    datasets: [
      {
        data: [
          stats.languageBreakdown?.english || 0,
          stats.languageBreakdown?.hindi || 0,
          stats.languageBreakdown?.telugu || 0
        ],
        backgroundColor: ['#6366f1', '#f59e0b', '#14b8a6'],
        borderColor: ['#4f46e5', '#d97706', '#0d9488'],
        borderWidth: 2,
        hoverOffset: 6
      }
    ]
  };

  const donutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#cbd5e1',
          font: { family: 'Inter', size: 11 },
          padding: 14
        }
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        titleColor: '#f8fafc',
        bodyColor: '#e2e8f0',
        borderColor: '#334155',
        borderWidth: 1,
        padding: 10
      }
    },
    cutout: '70%'
  };

  // 2. Priority Distribution Data
  const priorityData = {
    labels: ['Critical', 'High', 'Medium', 'Low'],
    datasets: [
      {
        label: 'Complaint Volume',
        data: [
          stats.priorityDistribution?.CRITICAL || 0,
          stats.priorityDistribution?.HIGH || 0,
          stats.priorityDistribution?.MEDIUM || 0,
          stats.priorityDistribution?.LOW || 0
        ],
        backgroundColor: ['#f43f5e', '#fbbf24', '#3b82f6', '#10b981'],
        borderRadius: 8,
        borderWidth: 0
      }
    ]
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        titleColor: '#f8fafc',
        bodyColor: '#e2e8f0',
        borderColor: '#334155',
        borderWidth: 1
      }
    },
    scales: {
      x: {
        ticks: { color: '#94a3b8', font: { family: 'Inter', size: 11 } },
        grid: { display: false }
      },
      y: {
        ticks: { color: '#94a3b8', stepSize: 1 },
        grid: { color: 'rgba(51, 65, 85, 0.3)' }
      }
    }
  };

  // 3. Category Volume Data
  const categoryLabels = Object.keys(stats.categoryBreakdown || {});
  const categoryValues = Object.values(stats.categoryBreakdown || {});

  const categoryData = {
    labels: categoryLabels.length > 0 ? categoryLabels : ['Water', 'Electricity', 'Roads', 'Health', 'Safety'],
    datasets: [
      {
        label: 'Tickets',
        data: categoryValues.length > 0 ? categoryValues : [3, 4, 3, 2, 3],
        backgroundColor: '#818cf8',
        borderRadius: 6
      }
    ]
  };

  const horizontalBarOptions = {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: {
        ticks: { color: '#94a3b8', stepSize: 1 },
        grid: { color: 'rgba(51, 65, 85, 0.3)' }
      },
      y: {
        ticks: { color: '#cbd5e1', font: { family: 'Inter', size: 10 } },
        grid: { display: false }
      }
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      
      {/* Chart 1: Language Breakdown */}
      <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <PieChart className="w-4 h-4 text-indigo-400" />
            <h3 className="font-bold text-sm text-slate-200">Language Distribution</h3>
          </div>
          <span className="text-[11px] text-slate-400 font-medium px-2 py-0.5 rounded bg-slate-800 border border-slate-700">
            Trilingual
          </span>
        </div>
        <div className="h-56 relative flex items-center justify-center">
          <Doughnut data={langData} options={donutOptions} />
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-2xl font-extrabold text-white">{stats.totalComplaints}</span>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest">Total</span>
          </div>
        </div>
      </div>

      {/* Chart 2: Priority & Urgency Levels */}
      <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-rose-400" />
            <h3 className="font-bold text-sm text-slate-200">Priority & Urgency Risk</h3>
          </div>
          <span className="text-[11px] text-rose-400 font-medium px-2 py-0.5 rounded bg-rose-950/60 border border-rose-800/40">
            Explainable AI
          </span>
        </div>
        <div className="h-56">
          <Bar data={priorityData} options={barOptions} />
        </div>
      </div>

      {/* Chart 3: Category Volume Breakdown */}
      <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-teal-400" />
            <h3 className="font-bold text-sm text-slate-200">Category Breakdown</h3>
          </div>
          <span className="text-[11px] text-slate-400 font-medium px-2 py-0.5 rounded bg-slate-800 border border-slate-700">
            7 Domains
          </span>
        </div>
        <div className="h-56">
          <Bar data={categoryData} options={horizontalBarOptions} />
        </div>
      </div>

    </div>
  );
}

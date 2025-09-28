 
import React from 'react';
import ChartComponent from '../ChartComponent.jsx';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, Title, Tooltip, Legend);

// Analytics page with mock charts
const AnalyticsPage = ({ isDarkMode, cardBgClass, textClass, subtleTextClass, headerBorderClass }) => {
    const engagementFunnelData = {
        labels: ['Views', 'Sign-ups', 'Active Users', 'Bookings'],
        datasets: [{ label: 'Users', data: [10000, 4500, 3800, 212], backgroundColor: isDarkMode ? '#6366f1' : '#4f46e5' }]
    };

    const weeklyTrendsData = {
        labels: ['W1', 'W2', 'W3', 'W4', 'W5'],
        datasets: [{ label: 'Interactions', data: [500, 750, 600, 900, 850], borderColor: isDarkMode ? '#34d399' : '#22c55e', tension: 0.4 }]
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                labels: { color: isDarkMode ? '#cbd5e1' : '#334155' }
            },
            tooltip: {
                backgroundColor: isDarkMode ? '#1e293b' : '#fff',
                borderColor: isDarkMode ? '#475569' : '#e2e8f0',
                borderWidth: 1,
                titleColor: isDarkMode ? '#e2e8f0' : '#334155',
                bodyColor: isDarkMode ? '#cbd5e1' : '#334155'
            }
        },
        scales: {
            x: {
                ticks: { color: isDarkMode ? '#94a3b8' : '#64748b' },
                grid: { color: isDarkMode ? '#334155' : '#e2e8f0' }
            },
            y: {
                ticks: { color: isDarkMode ? '#94a3b8' : '#64748b' },
                grid: { color: isDarkMode ? '#334155' : '#e2e8f0' }
            }
        }
    };

    return (
        <>
            <h1 className="text-3xl font-extrabold mb-6">Advanced Analytics</h1>
            <p className={`text-lg ${subtleTextClass} mb-8`}>Dive deeper into psychological trends and engagement data.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className={`${cardBgClass} rounded-2xl p-6 shadow-xl border ${headerBorderClass}`}>
                    <h2 className={`text-xl font-semibold mb-4 ${textClass}`}>Engagement Funnel</h2>
                    <div className="h-64 flex items-center justify-center">
                        <ChartComponent type="bar" data={engagementFunnelData} options={chartOptions} />
                    </div>
                </div>
                <div className={`${cardBgClass} rounded-2xl p-6 shadow-xl border ${headerBorderClass}`}>
                    <h2 className={`text-xl font-semibold mb-4 ${textClass}`}>Weekly Usage Trends</h2>
                    <div className="h-64 flex items-center justify-center">
                        <ChartComponent type="line" data={weeklyTrendsData} options={chartOptions} />
                    </div>
                </div>
            </div>
        </>
    );
};

export default AnalyticsPage;

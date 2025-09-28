 
import React, { useState } from 'react';
import ChartComponent from '../ChartComponent.jsx';
import MetricCard from '../MetricCard.jsx';
import { trendData, resourceUtilizationData, stressLevelData, studentYearData, liveFeedData, wordCloudData, leaderboardData } from '../../data.js';

// The main dashboard content page
const DashboardPage = ({ isDarkMode, cardBgClass, textClass, subtleTextClass, headerBorderClass }) => {
    const [keyMetrics] = useState({
        totalStudents: '12,450',
        totalInteractions: '3,892',
        avgAnxietyScore: '5.7',
        counselorBookings: '212',
    });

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
            {/* Key Metrics Section */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              <MetricCard title="Total Students" value={keyMetrics.totalStudents} icon={<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 19a6 6 0 0 0-12 0"/><circle cx="8" cy="10" r="4"/><path d="M22 19a6 6 0 0 0-6-6h-2c-.75 0-1.45.2-2.04.53"/><rect width="4" height="4" x="15" y="7" rx="1"/></svg>} color="#4338CA" isDarkMode={isDarkMode} />
              <MetricCard title="Total App Interactions" value={keyMetrics.totalInteractions} icon={<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>} color="#059669" isDarkMode={isDarkMode} />
              <MetricCard title="Avg. Anxiety Score" value={keyMetrics.avgAnxietyScore} icon={<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>} color="#F59E0B" isDarkMode={isDarkMode} />
              <MetricCard title="Counselor Bookings" value={keyMetrics.counselorBookings} icon={<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 7v6l2.5 1.5"/><circle cx="12" cy="12" r="10"/></svg>} color="#E11D48" isDarkMode={isDarkMode} />
            </section>

            {/* Charts Section */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
              <div className={`${cardBgClass} rounded-2xl p-6 shadow-xl border ${headerBorderClass}`}>
                <h2 className={`text-xl font-extrabold mb-6 ${textClass}`}>Monthly Mental Health Trends</h2>
                <div className="h-80">
                  <ChartComponent type="line" data={trendData} options={chartOptions} />
                </div>
              </div>
              <div className={`${cardBgClass} rounded-2xl p-6 shadow-xl border ${headerBorderClass}`}>
                <h2 className={`text-xl font-extrabold mb-6 ${textClass}`}>Psychoeducational Resource Utilization</h2>
                <div className="h-80">
                  <ChartComponent type="bar" data={resourceUtilizationData} options={chartOptions} />
                </div>
              </div>
            </section>

            {/* Pie Charts Section */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
              <div className={`${cardBgClass} rounded-2xl p-6 shadow-xl border ${headerBorderClass}`}>
                <h2 className={`text-xl font-extrabold mb-6 ${textClass}`}>Reported Stress Levels</h2>
                <div className="h-80 flex items-center justify-center">
                  <ChartComponent type="pie" data={stressLevelData} options={{...chartOptions, scales: {}}} />
                </div>
              </div>
              <div className={`${cardBgClass} rounded-2xl p-6 shadow-xl border ${headerBorderClass}`}>
                <h2 className={`text-xl font-extrabold mb-6 ${textClass}`}>Students by Academic Year</h2>
                <div className="h-80 flex items-center justify-center">
                  <ChartComponent type="pie" data={studentYearData} options={{...chartOptions, scales: {}}} />
                </div>
              </div>
            </section>

            {/* Advanced Features Section */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
                <div className={`${cardBgClass} rounded-2xl p-6 shadow-xl border ${headerBorderClass}`}>
                    <h2 className={`text-xl font-extrabold mb-6 ${textClass}`}>Live Activity Feed</h2>
                    <div className={`h-64 overflow-y-auto space-y-3 p-2 rounded-lg border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'}`}>
                        {liveFeedData.map((activity, index) => (
                            <div key={index} className={`flex items-center space-x-2 ${subtleTextClass}`}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                                <p className="text-sm">{activity}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className={`${cardBgClass} rounded-2xl p-6 shadow-xl border ${headerBorderClass}`}>
                    <h2 className={`text-xl font-extrabold mb-6 ${textClass}`}>Sentiment Analysis Word Cloud</h2>
                    <div className="h-64 flex flex-wrap gap-2 items-center justify-center p-4">
                        {wordCloudData.map((word, index) => (
                            <span key={index} style={{ fontSize: `${12 + Math.random() * 20}px` }} className={`font-semibold ${subtleTextClass}`}>
                                {word}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Predictive Analytics & Leaderboard */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
                <div className={`${cardBgClass} rounded-2xl p-6 shadow-xl border ${headerBorderClass}`}>
                    <h2 className={`text-xl font-extrabold mb-6 ${textClass}`}>Predictive Analytics</h2>
                    <div className="space-y-4">
                        <div className={`flex items-center space-x-4 p-4 rounded-xl border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'}`}>
                            <div className="p-3 rounded-full bg-indigo-500 bg-opacity-20 text-indigo-500">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
                            </div>
                            <div>
                                <h3 className={`text-lg font-medium ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>Potential Burnout Spike</h3>
                                <p className={`text-sm ${subtleTextClass}`}>A significant increase in burnout is projected for the last two weeks of the semester.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={`${cardBgClass} rounded-2xl p-6 shadow-xl border ${headerBorderClass}`}>
                    <h2 className={`text-xl font-extrabold mb-6 ${textClass}`}>Peer Supporter Leaderboard</h2>
                    <ul className="space-y-3">
                        {leaderboardData.map((supporter, index) => (
                            <li key={index} className={`flex items-center justify-between p-3 rounded-lg border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'}`}>
                                <div className="flex items-center space-x-3">
                                    <span className={`text-xl font-bold w-6 text-center ${subtleTextClass}`}>{index + 1}</span>
                                    <div>
                                        <p className={`font-semibold ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>{supporter.name}</p>
                                        <p className={`text-sm ${subtleTextClass}`}>{supporter.title}</p>
                                    </div>
                                </div>
                                <span className="text-emerald-500 font-bold">{supporter.points} pts</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </>
    );
};

export default DashboardPage;

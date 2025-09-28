import React, { useState } from 'react';
import MetricCard from './MetricCard';
import ChartComponent from './ChartComponent';
import AIChatSupport from './student/AIChatSupport.jsx';
import AppointmentBooking from './student/AppointmentBooking.jsx';
import ResourceHub from './student/ResourceHub.jsx';
import PeerSupportForum from './student/PeerSupportForum.jsx';
import { studentWellnessData, upcomingAppointments as initialAppointments, recentActivity } from '../data.js';

const StudentDashboardView = ({ onSwitchToWebsite, activePage, setActivePage, theme, toggleTheme }) => {
  const pages = ['Dashboard', 'Book Appointment', 'AI Support', 'Resources', 'Peer Support'];
  const [upcomingAppointments, setUpcomingAppointments] = useState(initialAppointments);

  const isDarkMode = theme === 'dark';
  
  const dashboardBgClass = isDarkMode ? 'bg-slate-950' : 'bg-slate-50';
  const sidebarBgClass = isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100';
  const textClass = isDarkMode ? 'text-slate-100' : 'text-slate-900';
  const subtleTextClass = isDarkMode ? 'text-slate-400' : 'text-slate-500';
  const cardBgClass = isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100';
  const headerBorderClass = isDarkMode ? 'border-slate-800' : 'border-slate-200';

  const chartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: isDarkMode ? '#1e293b' : '#fff',
          borderColor: isDarkMode ? '#475569' : '#e2e8f0',
          borderWidth: 1,
          titleColor: isDarkMode ? '#e2e8f0' : '#334155',
          bodyColor: isDarkMode ? '#cbd5e1' : '#334155'
        }
      },
      scales: {
        x: { ticks: { color: isDarkMode ? '#94a3b8' : '#64748b' }, grid: { color: isDarkMode ? '#334155' : '#e2e8f0' } },
        y: { ticks: { color: isDarkMode ? '#94a3b8' : '#64748b' }, grid: { color: isDarkMode ? '#334155' : '#e2e8f0' } }
      }
    };

  const handleCancelAppointment = (id) => {
    setUpcomingAppointments(prev => prev.filter(app => app.id !== id));
    // Here you would also show a toast notification
  };
  
  const ActivityIcon = ({ type }) => {
    switch (type) {
      case 'video': return <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>;
      case 'audio': return <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15.536a5 5 0 001.414 1.414m2.828-9.9a9 9 0 012.728-2.728" /></svg>;
      case 'chat': return <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>;
      case 'forum': return <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a2 2 0 01-2-2V4a2 2 0 012-2h8a2 2 0 012 2v4z" /></svg>;
      default: return null;
    }
  };


  const renderContent = () => {
    switch (activePage) {
      case 'Dashboard':
        return (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <MetricCard title="Wellness Score" value="88%" description="Based on recent activity" color="#22c55e" isDarkMode={isDarkMode} />
              <MetricCard title="Upcoming Sessions" value={upcomingAppointments.length} description="View and manage below" color="#3b82f6" isDarkMode={isDarkMode} />
              <MetricCard title="Resources Accessed" value="12" description="This month" color="#8b5cf6" isDarkMode={isDarkMode} />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Column */}
              <div className="lg:col-span-2 space-y-8">
                <div className={`${cardBgClass} rounded-2xl p-6 shadow-xl border ${headerBorderClass}`}>
                  <h2 className={`text-xl font-extrabold mb-4 ${textClass}`}>Upcoming Appointments</h2>
                  <div className="space-y-4">
                    {upcomingAppointments.length > 0 ? upcomingAppointments.map(app => (
                       <div key={app.id} className={`p-4 rounded-lg flex items-center space-x-4 ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
                        <img src={app.img} alt={app.counselor} className="w-12 h-12 rounded-full object-cover" />
                        <div className="flex-1">
                          <p className="font-bold">{app.counselor}</p>
                          <p className={`text-sm ${subtleTextClass}`}>{app.date} at {app.time}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                           <button onClick={() => setActivePage('Book Appointment')} className={`py-1 px-3 text-xs font-medium rounded-full ${isDarkMode ? 'bg-slate-700 hover:bg-slate-600' : 'bg-slate-200 hover:bg-slate-300'}`}>Reschedule</button>
                           <button onClick={() => handleCancelAppointment(app.id)} className={`py-1 px-3 text-xs font-medium rounded-full ${isDarkMode ? 'bg-red-900/50 hover:bg-red-900/80 text-red-300' : 'bg-red-100 hover:bg-red-200 text-red-700'}`}>Cancel</button>
                        </div>
                      </div>
                    )) : <p className={subtleTextClass}>No upcoming appointments.</p>}
                  </div>
                </div>

                 <div className={`${cardBgClass} rounded-2xl p-6 shadow-xl border ${headerBorderClass}`}>
                  <h2 className={`text-xl font-extrabold mb-4 ${textClass}`}>Your Wellness Trends</h2>
                   <div className="h-64">
                    <ChartComponent type="line" data={studentWellnessData} options={chartOptions} />
                  </div>
                </div>
              </div>

              {/* Side Column */}
              <div className={`${cardBgClass} rounded-2xl p-6 shadow-xl border ${headerBorderClass}`}>
                 <h2 className={`text-xl font-extrabold mb-4 ${textClass}`}>Recent Activity</h2>
                 <ul className="space-y-4">
                    {recentActivity.map(activity => (
                        <li key={activity.id} className="flex items-center space-x-3">
                            <div className={`p-2 rounded-full ${isDarkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>
                               <ActivityIcon type={activity.icon} />
                            </div>
                            <div>
                                <p className="font-semibold text-sm">{activity.title}</p>
                                <p className={`text-xs ${subtleTextClass}`}>{activity.time}</p>
                            </div>
                        </li>
                    ))}
                 </ul>
              </div>
            </div>
          </>
        );
      case 'AI Support':
        return <AIChatSupport />;
      case 'Book Appointment':
        return <AppointmentBooking isDarkMode={isDarkMode} />;
      case 'Resources':
        return <ResourceHub />;
      case 'Peer Support':
        return <PeerSupportForum />;
      default:
        return <div>Page not found</div>;
    }
  };

  return (
    <div className={`min-h-screen ${dashboardBgClass} ${textClass} font-sans flex antialiased`}>
    <div className={`absolute inset-0 bg-gradient-to-br ${isDarkMode ? 'from-slate-900 via-slate-950 to-slate-900' : 'from-indigo-50 via-white to-blue-50'} -z-10`} />
      <aside className={`hidden lg:flex flex-col w-64 ${sidebarBgClass} p-6 shadow-xl`}>
        <div className="flex items-center space-x-2 text-2xl font-bold mb-10">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 19a6 6 0 0 0-12 0"/><circle cx="8" cy="9" r="4"/><path d="M19 8v6"/><path d="M22 11h-6"/></svg>
          <span>WellNest</span>
        </div>
        <nav className="space-y-3">
          {pages.map((page) => (
            <a
              key={page}
              href="#"
              onClick={(e) => { e.preventDefault(); setActivePage(page); }}
              className={`flex items-center space-x-4 p-3 rounded-lg hover:bg-opacity-20 transition-colors duration-200 ${activePage === page ? 'bg-indigo-500 text-white' : (isDarkMode ? 'text-slate-300 hover:bg-slate-800 hover:text-white' : 'text-slate-600 hover:bg-slate-200 hover:text-indigo-600')}`}
            >
              <span>{page}</span>
            </a>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-6 lg:p-10 overflow-auto">
        <header className={`flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 border-b ${headerBorderClass} mb-6`}>
            <div className="mb-4 sm:mb-0">
              <h1 className="text-3xl font-extrabold">{activePage}</h1>
              <p className={`mt-1 ${subtleTextClass}`}>Welcome, Student</p>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={onSwitchToWebsite}
                className={`py-2 px-4 rounded-full border transition-colors duration-200 ${isDarkMode ? 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-200'}`}
              >
                Back to Website
              </button>
              <button
              onClick={toggleTheme}
              className={`py-2 px-4 rounded-full border transition-colors duration-200 ${isDarkMode ? 'bg-slate-800 text-yellow-400 border-slate-700 hover:bg-slate-700' : 'bg-white text-indigo-500 border-slate-200 hover:bg-slate-200'}`}
            >
              {isDarkMode ? 'Light Mode' : 'Dark Mode'}
            </button>
            </div>
          </header>
        {renderContent()}
      </main>
    </div>
  );
};

export default StudentDashboardView;
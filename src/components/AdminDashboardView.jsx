import React, { useState, useEffect } from 'react';
import DashboardPage from './admin/DashboardPage.jsx';
import UsersPage from './admin/UsersPage.jsx';
import AnalyticsPage from './admin/AnalyticsPage.jsx';
import ResourcesPage from './admin/ResourcesPage.jsx';
import ReportsPage from './admin/ReportsPage.jsx';
import SettingsPage from './admin/SettingsPage.jsx';

// Main component for the admin dashboard
const AdminDashboardView = ({ onSwitchToWebsite, activePage, setActivePage }) => {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const isDarkMode = theme === 'dark';

  const dashboardBgClass = isDarkMode ? 'bg-slate-950' : 'bg-slate-50';
  const sidebarBgClass = isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100';
  const textClass = isDarkMode ? 'text-slate-100' : 'text-slate-900';
  const subtleTextClass = isDarkMode ? 'text-slate-400' : 'text-slate-500';
  const cardBgClass = isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100';
  const headerBorderClass = isDarkMode ? 'border-slate-800' : 'border-slate-200';
  const inputBgClass = isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-300 text-slate-900';
  const inputPlaceholderClass = isDarkMode ? 'text-slate-400' : 'text-slate-400';

  const renderPage = () => {
    switch (activePage) {
      case 'Dashboard':
        return <DashboardPage isDarkMode={isDarkMode} cardBgClass={cardBgClass} textClass={textClass} subtleTextClass={subtleTextClass} headerBorderClass={headerBorderClass} />;
      case 'Users':
        return <UsersPage isDarkMode={isDarkMode} cardBgClass={cardBgClass} textClass={textClass} subtleTextClass={subtleTextClass} headerBorderClass={headerBorderClass} />;
      case 'Analytics':
        return <AnalyticsPage isDarkMode={isDarkMode} cardBgClass={cardBgClass} textClass={textClass} subtleTextClass={subtleTextClass} headerBorderClass={headerBorderClass} />;
      case 'Resources':
        return <ResourcesPage isDarkMode={isDarkMode} cardBgClass={cardBgClass} textClass={textClass} subtleTextClass={subtleTextClass} headerBorderClass={headerBorderClass} />;
      case 'Reports':
        return <ReportsPage isDarkMode={isDarkMode} cardBgClass={cardBgClass} textClass={textClass} subtleTextClass={subtleTextClass} headerBorderClass={headerBorderClass} inputBgClass={inputBgClass} />;
      case 'Settings':
        return <SettingsPage isDarkMode={isDarkMode} cardBgClass={cardBgClass} textClass={textClass} subtleTextClass={subtleTextClass} headerBorderClass={headerBorderClass} />;
      default:
        return null;
    }
  };

  return (
    <div className={`min-h-screen ${dashboardBgClass} ${textClass} font-sans flex antialiased`}>
      {/* Subtle Gradient Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${isDarkMode ? 'from-slate-900 via-slate-950 to-slate-900' : 'from-indigo-50 via-white to-blue-50'} -z-10`} />

      {/* Sidebar - Remains functional and clean */}
      <aside className={`hidden lg:flex flex-col w-64 ${sidebarBgClass} p-6 shadow-xl`}>
        <div className="flex items-center space-x-2 text-2xl font-bold mb-10">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
          <span>WellNest Admin</span>
        </div>
        <nav className="space-y-3">
          {['Dashboard', 'Users', 'Analytics', 'Resources', 'Reports', 'Settings'].map(item => (
            <a key={item} href="#" onClick={(e) => { e.preventDefault(); setActivePage(item); }} className={`flex items-center space-x-4 p-3 rounded-lg hover:bg-opacity-20 transition-colors duration-200 ${activePage === item ? 'bg-indigo-500 text-white' : (isDarkMode ? 'text-slate-300 hover:bg-slate-800 hover:text-white' : 'text-slate-600 hover:bg-slate-200 hover:text-indigo-600')}`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m16.24 7.76-1.41 1.41a2 2 0 0 1-2.83 0l-4.24-4.24a2 2 0 0 1 0-2.83l1.41-1.41a2 2 0 0 1 2.83 0l4.24 4.24a2 2 0 0 1 0 2.83z"/><path d="m10.24 13.76-1.41 1.41a2 2 0 0 1-2.83 0l-4.24-4.24a2 2 0 0 1 0-2.83l1.41-1.41a2 2 0 0 1 2.83 0l4.24 4.24a2 2 0 0 1 0 2.83z"/><path d="m17.76 17.76 1.41 1.41a2 2 0 0 1 0 2.83l-1.41 1.41a2 2 0 0 1-2.83 0l-4.24-4.24a2 2 0 0 1 0-2.83l1.41-1.41a2 2 0 0 1 2.83 0l4.24 4.24a2 2 0 0 1 0 2.83z"/><path d="m10.24 13.76-1.41 1.41a2 2 0 0 1-2.83 0l-4.24-4.24a2 2 0 0 1 0-2.83l1.41-1.41a2 2 0 0 1 2.83 0l4.24 4.24a2 2 0 0 1 0 2.83z"/></svg>
              <span className="font-medium">{item}</span>
            </a>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-10 overflow-auto">
        {/* Header */}
        <header className={`flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 border-b ${headerBorderClass} mb-6`}>
          <div className="mb-4 sm:mb-0">
            <h1 className="text-3xl font-extrabold">{activePage}</h1>
            <p className={`mt-1 ${subtleTextClass}`}>Welcome, Dr. Jane Doe</p>
          </div>
          <div className="flex items-center space-x-4">
             <button
              onClick={onSwitchToWebsite}
              className={`py-2 px-4 rounded-full border transition-colors duration-200 ${isDarkMode ? 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-200'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/><path d="M12 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z"/><path d="M2.2 12h20"/><path d="M12 2.2v19.6"/></svg>
            </button>
            <button
              onClick={toggleTheme}
              className={`py-2 px-4 rounded-full border transition-colors duration-200 ${isDarkMode ? 'bg-slate-800 text-yellow-400 border-slate-700 hover:bg-slate-700' : 'bg-white text-indigo-500 border-slate-200 hover:bg-slate-200'}`}
            >
              {isDarkMode ? <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg> : <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>}
            </button>
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className={`pl-10 pr-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 ${inputBgClass}`}
              />
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`absolute left-3 top-1/2 -translate-y-1/2 ${inputPlaceholderClass}`}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </div>
          </div>
        </header>

        {renderPage()}
      </main>
    </div>
  );
};

export default AdminDashboardView;

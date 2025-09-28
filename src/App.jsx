import React, { useState, useEffect } from 'react';
import WebsiteView from './components/WebsiteView.jsx';
import AdminDashboardView from './components/AdminDashboardView.jsx';
import StudentDashboardView from './components/StudentDashboardView.jsx';

// The main App component manages the view state
const App = () => {
  const [view, setView] = useState('website');
  const [userRole, setUserRole] = useState(null);
  const [activePage, setActivePage] = useState('Dashboard');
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
  
  // Reset activePage when switching views
  useEffect(() => {
    setActivePage('Dashboard');
  }, [view]);

  const handleDashboardSwitch = (role) => {
    setUserRole(role);
    setView('dashboard');
  };

  const handleWebsiteSwitch = () => {
    setUserRole(null); // Reset userRole when switching back to website
    setView('website');
  };

  if (view === 'website') {
    return <WebsiteView onSwitchToDashboard={handleDashboardSwitch} />;
  }

  if (view === 'dashboard') {
    if (userRole === 'counselor') {
      return (
        <AdminDashboardView 
          onSwitchToWebsite={handleWebsiteSwitch} 
          activePage={activePage} 
          setActivePage={setActivePage}
          theme={theme}
          toggleTheme={toggleTheme}
        />
      );
    } else if (userRole === 'student') {
      return (
        <StudentDashboardView 
          onSwitchToWebsite={handleWebsiteSwitch} 
          activePage={activePage} 
          setActivePage={setActivePage} 
          theme={theme}
          toggleTheme={toggleTheme}
        />
      );
    }
  }
  
  // Default return for any other state
  return <WebsiteView onSwitchToDashboard={handleDashboardSwitch} />;
};

export default App;
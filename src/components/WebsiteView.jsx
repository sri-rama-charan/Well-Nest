import React, { useState } from 'react';

// Public-facing website component
const WebsiteView = ({ onSwitchToDashboard }) => {
  const [showRoleSelection, setShowRoleSelection] = useState(false);
  
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans flex flex-col items-center justify-center p-6">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-blue-50 -z-10" />

      <header className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-10">
        <h1 className="text-3xl font-bold text-slate-800">WellNest</h1>
        <div className="flex gap-4">
          <button
            onClick={() => onSwitchToDashboard('counselor')}
            className="flex items-center space-x-2 py-2 px-4 rounded-full bg-slate-900 text-white shadow-lg transition-transform transform hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 7H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/><path d="M15 3h6v6"/><path d="m10 14 11-11"/></svg>
            <span className="text-sm font-medium">Counselor Portal</span>
          </button>
          <button
            onClick={() => onSwitchToDashboard('student')}
            className="flex items-center space-x-2 py-2 px-4 rounded-full bg-indigo-600 text-white shadow-lg transition-transform transform hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 19a6 6 0 0 0-12 0"/><circle cx="8" cy="9" r="4"/><path d="M19 8v6"/><path d="M22 11h-6"/></svg>
            <span className="text-sm font-medium">Student Login</span>
          </button>
        </div>
      </header>

      <main className="text-center py-20 px-4 max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight tracking-tight mb-6">
          A Safe Space for Every <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-blue-500">Mind</span>.
        </h2>
        <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
          Your confidential, all-in-one digital hub for mental wellness. Find support, connect with peers, and access resources designed for you.
        </p>
        <button 
          onClick={() => onSwitchToDashboard('student')}
          className="py-3 px-8 text-white font-semibold rounded-full bg-slate-900 shadow-xl transition-transform transform hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          Get Started as Student
        </button>
        <p className="text-slate-400 text-sm mt-4">It's free and always will be.</p>
      </main>
    </div>
)}


export default WebsiteView
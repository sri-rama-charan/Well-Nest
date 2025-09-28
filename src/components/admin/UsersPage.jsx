 
import React from 'react';
import { userList } from '../../data.js';

// Users management page
const UsersPage = ({ isDarkMode, cardBgClass, textClass, subtleTextClass, headerBorderClass }) => (
    <>
        <h1 className="text-3xl font-extrabold mb-6">User Management</h1>
        <p className={`text-lg ${subtleTextClass} mb-8`}>View and manage all registered user accounts.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {userList.map((user, index) => (
                <div key={index} className={`${cardBgClass} rounded-2xl p-6 shadow-xl border ${headerBorderClass} flex flex-col items-center text-center`}>
                    <div className={`p-4 rounded-full mb-4 ${isDarkMode ? 'bg-indigo-500 bg-opacity-20 text-indigo-400' : 'bg-indigo-100 text-indigo-600'}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    </div>
                    <h2 className={`text-xl font-semibold mb-2 ${textClass}`}>User ID: {user.id}</h2>
                    <p className={`text-sm font-bold ${user.status === 'Active' ? 'text-emerald-500' : 'text-slate-500'}`}>{user.status}</p>
                    <div className="mt-4 w-full text-left space-y-2">
                        <p className={`text-sm ${subtleTextClass}`}>Last Active: {user.activity}</p>
                        <p className={`text-sm ${subtleTextClass}`}>Sessions: {user.sessions}</p>
                    </div>
                </div>
            ))}
        </div>
    </>
);

export default UsersPage;

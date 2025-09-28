 
import React from 'react';

// Settings management page
const SettingsPage = ({ isDarkMode, cardBgClass, textClass, subtleTextClass, headerBorderClass }) => (
    <>
        <h1 className="text-3xl font-extrabold mb-6">Settings</h1>
        <p className={`text-lg ${subtleTextClass} mb-8`}>Configure portal settings and user permissions.</p>
        <div className={`${cardBgClass} rounded-2xl p-6 shadow-xl border ${headerBorderClass}`}>
            <h2 className={`text-xl font-semibold mb-4 ${textClass}`}>General Settings</h2>
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <label className={`font-medium ${textClass}`}>Enable Email Notifications</label>
                    <input type="checkbox" className={`h-5 w-5 rounded form-checkbox text-indigo-500 ${isDarkMode ? 'bg-slate-700 border-slate-600' : 'bg-white border-slate-300'}`} />
                </div>
                <div className="flex items-center justify-between">
                    <label className={`font-medium ${textClass}`}>Allow Counselor Profile Edits</label>
                    <input type="checkbox" className={`h-5 w-5 rounded form-checkbox text-indigo-500 ${isDarkMode ? 'bg-slate-700 border-slate-600' : 'bg-white border-slate-300'}`} />
                </div>
            </div>
        </div>
        <div className={`${cardBgClass} rounded-2xl p-6 shadow-xl border ${headerBorderClass} mt-6`}>
            <h2 className={`text-xl font-semibold mb-4 ${textClass}`}>Admin Roles</h2>
            <p className={`text-sm ${subtleTextClass}`}>Manage user permissions for different roles.</p>
        </div>
    </>
);

export default SettingsPage;

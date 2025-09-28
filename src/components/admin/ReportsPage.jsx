 
import React from 'react';

// Reports management page
const ReportsPage = ({ isDarkMode, cardBgClass, textClass, subtleTextClass, headerBorderClass, inputBgClass }) => (
    <>
        <h1 className="text-3xl font-extrabold mb-6">Reports</h1>
        <p className={`text-lg ${subtleTextClass} mb-8`}>Generate and export customized reports.</p>
        <div className={`${cardBgClass} rounded-2xl p-6 shadow-xl border ${headerBorderClass}`}>
            <h2 className={`text-xl font-semibold mb-4 ${textClass}`}>Report Generation</h2>
            <div className="space-y-4">
                <label className={`block ${subtleTextClass}`}>
                    <span className="font-semibold mb-1">Report Type</span>
                    <select className={`block w-full mt-1 rounded-md py-2 px-3 border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${inputBgClass}`}>
                        <option>User Engagement</option>
                        <option>Mental Health Trends</option>
                        <option>Resource Utilization</option>
                    </select>
                </label>
                <label className={`block ${subtleTextClass}`}>
                    <span className="font-semibold mb-1">Time Period</span>
                    <input type="date" className={`block w-full mt-1 rounded-md py-2 px-3 border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${inputBgClass}`} />
                </label>
                <button className="w-full py-3 bg-indigo-500 text-white rounded-lg font-semibold hover:bg-indigo-600 transition-colors">Generate Report</button>
            </div>
        </div>
        <div className={`${cardBgClass} rounded-2xl p-6 shadow-xl border ${headerBorderClass} mt-6`}>
            <h2 className={`text-xl font-semibold mb-4 ${textClass}`}>Recent Reports</h2>
            <ul className="space-y-2">
                <li className={`p-3 rounded-lg flex justify-between items-center ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
                    <p className={`font-medium ${textClass}`}>Report on Q1 2024 Trends</p>
                    <a href="#" className="text-indigo-500 hover:underline">Download</a>
                </li>
                <li className={`p-3 rounded-lg flex justify-between items-center ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
                    <p className={`font-medium ${textClass}`}>User Activity Summary (May)</p>
                    <a href="#" className="text-indigo-500 hover:underline">Download</a>
                </li>
            </ul>
        </div>
    </>
);

export default ReportsPage;

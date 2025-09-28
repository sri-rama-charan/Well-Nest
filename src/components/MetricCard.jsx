import React from 'react';

// Reusable component for displaying key metrics
const MetricCard = ({ title, value, icon, color, isDarkMode, description }) => (
    <div className={`p-6 rounded-2xl shadow-xl flex-1 min-w-[250px] transform transition-all duration-300 hover:scale-[1.02] border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
        <div className="flex justify-between items-start mb-4">
            <h3 className={`text-xl font-semibold ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>{title}</h3>
            <div className={`p-3 rounded-full bg-opacity-10`} style={{ backgroundColor: color + '20' }}>
                {icon}
            </div>
        </div>
        <p className={`text-4xl font-bold ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>{value}</p>
        {description && <p className={`text-sm mt-2 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{description}</p>}
    </div>
);

export default MetricCard;
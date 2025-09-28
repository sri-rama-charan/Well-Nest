 
import React from 'react';
import { resourceContent } from '../../data.js';

// Resources management page
const ResourcesPage = ({ isDarkMode, cardBgClass, textClass, subtleTextClass, headerBorderClass }) => (
    <>
        <h1 className="text-3xl font-extrabold mb-6">Resource Management</h1>
        <p className={`text-lg ${subtleTextClass} mb-8`}>Manage and update all psychoeducational materials.</p>
        <div className="space-y-4">
            <div className="flex justify-end">
                <button className="py-2 px-6 bg-indigo-500 text-white rounded-full font-semibold hover:bg-indigo-600 transition-colors">
                    Add New Resource
                </button>
            </div>
            <div className={`${cardBgClass} rounded-2xl p-6 shadow-xl border ${headerBorderClass}`}>
                <h2 className={`text-xl font-semibold mb-4 ${textClass}`}>Content Library</h2>
                <ul className="space-y-4">
                    {resourceContent.map((resource, index) => (
                        <li key={index} className={`flex flex-col sm:flex-row justify-between items-center p-4 rounded-lg border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'}`}>
                            <div className="flex-1 text-left mb-2 sm:mb-0">
                                <p className={`font-semibold ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>{resource.title}</p>
                                <p className={`text-sm ${subtleTextClass}`}>{resource.type} | {resource.language}</p>
                            </div>
                            <div className="flex items-center space-x-4">
                                <span className={`text-sm font-semibold ${subtleTextClass}`}>{resource.views} views</span>
                                <button className={`py-1 px-3 rounded-full text-xs font-medium ${isDarkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-200 text-slate-600'}`}>Edit</button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </>
);

export default ResourcesPage;

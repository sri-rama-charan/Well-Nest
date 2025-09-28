import React from 'react';

const CounselorProfile = ({ counselor, onBack, onBookSession, isDarkMode }) => {
  return (
    <div className={`p-4 md:p-6 ${isDarkMode ? 'text-slate-300' : 'text-slate-800'}`}>
      <button onClick={onBack} className="mb-6 flex items-center text-sm font-semibold text-blue-500 hover:underline">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Counselors
      </button>

      <div className={`p-6 rounded-2xl shadow-lg border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          <img src={counselor.img} alt={counselor.name} className="w-32 h-32 rounded-full object-cover border-4 border-blue-500/50" />
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold">{counselor.name}</h2>
            <p className={`text-lg font-semibold ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>{counselor.specialization}</p>
            <p className={`mt-1 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Speaks: {counselor.languages.join(', ')}</p>
            <button onClick={onBookSession} className="mt-4 py-2 px-6 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-colors">
              Book a Session
            </button>
          </div>
        </div>

        <div className="mt-8">
          <h3 className="text-xl font-bold border-b pb-2 mb-4 border-slate-200 dark:border-slate-700">About Me</h3>
          <p className="whitespace-pre-wrap">{counselor.bio}</p>
        </div>

        <div className="mt-8">
          <h3 className="text-xl font-bold border-b pb-2 mb-4 border-slate-200 dark:border-slate-700">Qualifications</h3>
          <ul className="list-disc list-inside space-y-2">
            {counselor.qualifications.map((q, i) => <li key={i}>{q}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CounselorProfile;
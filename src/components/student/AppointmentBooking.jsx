import React, { useState, useEffect } from 'react';
import { counselors as initialCounselors, upcomingAppointments as initialUpcoming, pastAppointments as initialPast } from '../../data';
import CounselorProfile from './CounselorProfile';
import CustomDropdown from '../CustomDropdown';
import Toast from '../Toast';

const AppointmentBooking = ({ isDarkMode }) => {
  // ... (all existing state variables remain the same)
  const [counselors, setCounselors] = useState(initialCounselors);
  const [filteredCounselors, setFilteredCounselors] = useState(initialCounselors);
  const [upcomingAppointments, setUpcomingAppointments] = useState(initialUpcoming);
  const [pastAppointments, setPastAppointments] = useState(initialPast);
  const [filters, setFilters] = useState({ specialization: 'All', language: 'All' });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCounselor, setSelectedCounselor] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [bookingStep, setBookingStep] = useState(1);
  const [bookingDetails, setBookingDetails] = useState({
    anonymous: false,
    urgency: 'Normal',
    agreedToTerms: false,
  });
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [viewingProfile, setViewingProfile] = useState(null);
  const [reschedulingAppointment, setReschedulingAppointment] = useState(null);
  const [showPastAppointments, setShowPastAppointments] = useState(false);

  // New state for calendar navigation
  const [currentDate, setCurrentDate] = useState(new Date());


  const specializations = ['All', ...new Set(initialCounselors.map(c => c.specialization))];
  const languages = ['All', ...new Set(initialCounselors.flatMap(c => c.languages))];
  
  // ... (all existing handler functions like handleFilterChange, applyFilters, etc. remain the same)
    const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const applyFilters = () => {
    let result = initialCounselors;
    if (filters.specialization !== 'All') {
      result = result.filter(c => c.specialization === filters.specialization);
    }
    if (filters.language !== 'All') {
      result = result.filter(c => c.languages.includes(filters.language));
    }
    setFilteredCounselors(result);
  };

  const resetFilters = () => {
    setFilters({ specialization: 'All', language: 'All' });
    setFilteredCounselors(initialCounselors);
  };

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  const openBookingModal = (counselor, appointment = null) => {
    setSelectedCounselor(counselor);
    setReschedulingAppointment(appointment);
    setIsModalOpen(true);
    setBookingStep(1);
    setSelectedDate(null);
    setSelectedTime('');
    setBookingDetails({ anonymous: false, urgency: 'Normal', agreedToTerms: false });
  };

  const closeBookingModal = () => {
    setIsModalOpen(false);
    setSelectedCounselor(null);
    setReschedulingAppointment(null);
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setSelectedTime('');
    setBookingStep(2);
  };

  const handleTimeSelect = (time) => {
    setSelectedTime(time);
    setBookingStep(3);
  };

  const handleConfirmBooking = () => {
    if (!bookingDetails.agreedToTerms) return;

    if (reschedulingAppointment) {
      // Logic to update an existing appointment
      setUpcomingAppointments(prev =>
        prev.map(app =>
          app.id === reschedulingAppointment.id
            ? { ...app, date: selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), time: selectedTime }
            : app
        )
      );
      showToast('Appointment rescheduled successfully!');
    } else {
      // Logic to add a new appointment
      const newAppointment = {
        id: Math.random(),
        counselor: selectedCounselor.name,
        img: selectedCounselor.img,
        date: selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        time: selectedTime,
        status: 'Confirmed'
      };
      setUpcomingAppointments(prev => [newAppointment, ...prev]);
      showToast('Appointment booked successfully!');
    }

    closeBookingModal();
  };
  
  const handleCancelAppointment = (id) => {
    setUpcomingAppointments(prev => prev.filter(app => app.id !== id));
    showToast('Appointment cancelled successfully.', 'error');
  };

  // --- REBUILT CALENDAR AND TIME SLOT LOGIC ---

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };
  
  const goToPrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const renderCalendar = () => {
    const month = currentDate.getMonth();
    const year = currentDate.getFullYear();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Normalize today to midnight for accurate comparison

    const days = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
        days.push(<div key={`empty-${i}`}></div>);
    }
    
    for (let i = 1; i <= daysInMonth; i++) {
        const date = new Date(year, month, i);
        const dateString = date.toISOString().split('T')[0];
        const isPast = date < today;
        const isAvailable = selectedCounselor.availability[dateString] && !isPast;
        const isSelected = selectedDate?.toDateString() === date.toDateString();

        let dayClasses = `p-2 rounded-full text-center text-sm transition-colors cursor-pointer`;
        if (isPast) {
            dayClasses += ` ${isDarkMode ? 'text-slate-600' : 'text-slate-300'} cursor-not-allowed`;
        } else if (isSelected) {
            dayClasses += ' bg-blue-600 text-white';
        } else if (isAvailable) {
            dayClasses += ` ${isDarkMode ? 'bg-slate-700 hover:bg-slate-600 text-slate-100' : 'bg-slate-100 hover:bg-slate-200 text-slate-800'}`;
        } else {
             dayClasses += ` ${isDarkMode ? 'text-slate-500' : 'text-slate-400'} cursor-not-allowed`;
        }

        days.push(
            <button key={i} onClick={() => isAvailable && handleDateSelect(date)} disabled={!isAvailable} className={dayClasses}>
                {i}
            </button>
        );
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <button onClick={goToPrevMonth}>&lt;</button>
                <h4 className="font-semibold">{currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}</h4>
                <button onClick={goToNextMonth}>&gt;</button>
            </div>
             <div className="grid grid-cols-7 gap-2 text-xs text-center text-slate-500 mb-2">
                <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
            </div>
            <div className="grid grid-cols-7 gap-2">
                {days}
            </div>
        </div>
    );
  };

  const renderTimeSlots = () => {
    if (!selectedDate) return null;
    const dateString = selectedDate.toISOString().split('T')[0];
    const times = selectedCounselor.availability[dateString] || [];

    if (times.length === 0) {
        return <p className="text-sm text-slate-500 mt-4">No available slots for this date.</p>;
    }

    return (
        <div className="grid grid-cols-3 gap-2">
            {times.map(time => (
                <button
                    key={time}
                    onClick={() => handleTimeSelect(time)}
                    className={`p-2 rounded-lg text-sm transition-colors ${
                        selectedTime === time
                            ? 'bg-blue-600 text-white'
                            : isDarkMode ? 'bg-slate-700 hover:bg-slate-600 text-slate-100' : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                    }`}
                >
                    {time}
                </button>
            ))}
        </div>
    );
  };
  
  if (viewingProfile) {
    const profile = counselors.find(c => c.id === viewingProfile);
    return <CounselorProfile counselor={profile} onBack={() => setViewingProfile(null)} onBookSession={() => openBookingModal(profile)} isDarkMode={isDarkMode} />;
  }

  // --- JSX remains the same below this line ---
  return (
    <div className={`p-4 md:p-6 ${isDarkMode ? 'text-slate-300' : 'text-slate-800'}`}>
      {toast.show && <Toast message={toast.message} type={toast.type} onClose={() => setToast({ ...toast, show: false })} />}
      
      {/* Booking Section */}
      <div className={`p-6 rounded-2xl shadow-lg border mb-8 ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
        <h2 className="text-2xl font-bold mb-4">Find a Counsellor</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <CustomDropdown 
            label="Specialization"
            options={specializations}
            selected={filters.specialization}
            onSelect={(value) => handleFilterChange('specialization', value)}
            isDarkMode={isDarkMode}
          />
          <CustomDropdown 
            label="Language"
            options={languages}
            selected={filters.language}
            onSelect={(value) => handleFilterChange('language', value)}
            isDarkMode={isDarkMode}
          />
          <div className="flex items-end space-x-2">
            <button onClick={applyFilters} className="w-full py-2 px-4 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-colors">Apply</button>
            <button onClick={resetFilters} className={`w-full py-2 px-4 font-semibold rounded-lg shadow-md transition-colors ${isDarkMode ? 'bg-slate-700 hover:bg-slate-600' : 'bg-slate-200 hover:bg-slate-300'}`}>Reset</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCounselors.map(counselor => (
            <div key={counselor.id} className={`rounded-2xl shadow-md border overflow-hidden ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
              <img src={counselor.img} alt={counselor.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="font-bold text-lg">{counselor.name}</h3>
                <p className={`text-sm ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>{counselor.specialization}</p>
                <p className={`text-xs mt-1 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{counselor.languages.join(', ')}</p>
                <div className="flex space-x-2 mt-4">
                  <button onClick={() => openBookingModal(counselor)} className="flex-1 py-2 px-3 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors">Book Session</button>
                  <button onClick={() => setViewingProfile(counselor.id)} className={`flex-1 py-2 px-3 text-sm font-semibold rounded-lg transition-colors ${isDarkMode ? 'bg-slate-700 hover:bg-slate-600' : 'bg-slate-200 hover:bg-slate-300'}`}>View Profile</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Student Dashboard */}
      <div className={`p-6 rounded-2xl shadow-lg border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
        <h2 className="text-2xl font-bold mb-4">Your Dashboard</h2>
        <h3 className="text-xl font-semibold mb-4">Upcoming Appointments</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {upcomingAppointments.map(app => (
            <div key={app.id} className={`p-4 rounded-lg shadow-inner flex items-center space-x-4 ${isDarkMode ? 'bg-slate-800 border border-slate-700' : 'bg-slate-50 border border-slate-200'}`}>
              <img src={app.img} alt={app.counselor} className="w-16 h-16 rounded-full object-cover" />
              <div className="flex-1">
                <p className="font-bold">{app.counselor}</p>
                <p className="text-sm">{app.date} at {app.time}</p>
                <p className="text-xs font-semibold text-green-500">{app.status}</p>
              </div>
              <div className="flex flex-col space-y-2">
                <button onClick={() => openBookingModal(counselors.find(c => c.name === app.counselor), app)} className={`py-1 px-3 text-xs font-medium rounded-full ${isDarkMode ? 'bg-slate-700 hover:bg-slate-600' : 'bg-slate-200 hover:bg-slate-300'}`}>Reschedule</button>
                <button onClick={() => handleCancelAppointment(app.id)} className={`py-1 px-3 text-xs font-medium rounded-full ${isDarkMode ? 'bg-red-900/50 hover:bg-red-900/80 text-red-300' : 'bg-red-100 hover:bg-red-200 text-red-700'}`}>Cancel</button>
              </div>
            </div>
          ))}
        </div>
        <button
            onClick={() => setShowPastAppointments(!showPastAppointments)}
            className="text-sm text-blue-500 mt-4"
        >
            {showPastAppointments ? 'Hide' : 'Show'} Past Appointments
        </button>
        {showPastAppointments && (
            <div className="mt-4">
                <h3 className="text-xl font-semibold mb-4">Past Appointments</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pastAppointments.map(app => (
                    <div key={app.id} className={`p-4 rounded-lg shadow-inner flex items-center space-x-4 ${isDarkMode ? 'bg-slate-800/50 border border-slate-700/50' : 'bg-slate-50/50 border border-slate-200/50'}`}>
                      <img src={app.img} alt={app.counselor} className="w-16 h-16 rounded-full object-cover opacity-50" />
                      <div className="flex-1">
                        <p className={`font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>{app.counselor}</p>
                        <p className={`text-sm ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>{app.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
            </div>
        )}
      </div>

      {/* Booking Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className={`rounded-2xl shadow-2xl w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6 ${isDarkMode ? 'bg-slate-900 text-slate-100' : 'bg-white text-slate-900'}`}>
            <div className="p-6 border-r border-slate-200 dark:border-slate-800">
                <h3 className="font-bold text-xl mb-4">
                    {reschedulingAppointment ? 'Reschedule Session with' : 'Book a Session with'} {selectedCounselor.name}
                </h3>
                {bookingStep === 1 && renderCalendar()}
                {bookingStep >= 2 && (
                    <div>
                        <div className="flex justify-between items-center mb-2">
                             <h4 className="font-semibold">Select a Time</h4>
                             <button onClick={() => setBookingStep(1)} className="text-xs text-blue-500">Change Date</button>
                        </div>
                       
                        {renderTimeSlots()}
                    </div>
                )}
            </div>
            <div className="p-6">
                {bookingStep === 3 ? (
                    <div>
                        <h3 className="font-bold text-xl mb-4">Confirm Your Booking</h3>
                        <div className={`p-4 rounded-lg mb-4 ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
                            <p><strong>Counsellor:</strong> {selectedCounselor.name}</p>
                            <p><strong>Date:</strong> {selectedDate?.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                            <p><strong>Time:</strong> {selectedTime}</p>
                        </div>
                         <div className="space-y-4">
                            <label className="flex items-center">
                                <input type="checkbox" checked={bookingDetails.anonymous} onChange={(e) => setBookingDetails({...bookingDetails, anonymous: e.target.checked})} className="form-checkbox h-5 w-5 rounded text-blue-600 bg-slate-200 dark:bg-slate-700 border-slate-300 dark:border-slate-600"/>
                                <span className="ml-2">Book Anonymously</span>
                            </label>
                            <div>
                                <label className="font-semibold mb-2 block">Urgency Level</label>
                                <div className="flex space-x-2">
                                    {['Low', 'Normal', 'High'].map(level => (
                                        <button 
                                            key={level}
                                            onClick={() => setBookingDetails({...bookingDetails, urgency: level})}
                                            className={`py-1 px-3 text-sm rounded-full transition-colors ${bookingDetails.urgency === level ? 'bg-blue-600 text-white' : (isDarkMode ? 'bg-slate-700' : 'bg-slate-200')}`}
                                        >
                                            {level}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <label className="flex items-center text-sm">
                                <input type="checkbox" checked={bookingDetails.agreedToTerms} onChange={(e) => setBookingDetails({...bookingDetails, agreedToTerms: e.target.checked})} className="form-checkbox h-5 w-5 rounded text-blue-600 bg-slate-200 dark:bg-slate-700 border-slate-300 dark:border-slate-600"/>
                                <span className="ml-2">I agree to the <a href="#" className="text-blue-500">Terms and Conditions</a>.</span>
                            </label>
                         </div>
                        <div className="flex space-x-2 mt-6">
                            <button onClick={closeBookingModal} className={`flex-1 py-2 px-4 font-semibold rounded-lg ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>Cancel</button>
                            <button onClick={handleConfirmBooking} disabled={!bookingDetails.agreedToTerms} className="flex-1 py-2 px-4 bg-blue-600 text-white font-semibold rounded-lg disabled:bg-slate-400 dark:disabled:bg-slate-600">
                                {reschedulingAppointment ? 'Confirm Reschedule' : 'Confirm Booking'}
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="text-center text-slate-500 dark:text-slate-400 h-full flex items-center justify-center">
                        <p>Please select an available date to see time slots.</p>
                    </div>
                )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentBooking;
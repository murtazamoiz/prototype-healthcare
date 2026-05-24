import { createContext, useContext, useState } from 'react';
import { patient, upcomingAppointments as initialAppointments } from '../data/mockData';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [activeTab, setActiveTab] = useState('symptoms');
  const [bookingFilter, setBookingFilter] = useState(null);
  const [appointments, setAppointments] = useState(initialAppointments);

  const navigateToBook = (specialty = null) => {
    if (specialty) {
      setBookingFilter(specialty);
    }
    setActiveTab('book');
  };

  const addAppointment = (appointment) => {
    setAppointments(prev => [...prev, appointment]);
  };

  const updateAppointment = (id, updates) => {
    setAppointments(prev => prev.map(apt =>
      apt.id === id ? { ...apt, ...updates } : apt
    ));
  };

  const cancelAppointment = (id) => {
    setAppointments(prev => prev.map(apt =>
      apt.id === id ? { ...apt, _cancelled: true } : apt
    ));
  };

  return (
    <AppContext.Provider value={{
      patient,
      activeTab,
      setActiveTab,
      bookingFilter,
      setBookingFilter,
      navigateToBook,
      appointments,
      addAppointment,
      updateAppointment,
      cancelAppointment
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
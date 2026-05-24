import { AppProvider, useApp } from './context/AppContext';
import { useState } from 'react';
import './styles.css';
import SymptomsScreen from './screens/SymptomsScreen';
import RecordsScreen from './screens/RecordsScreen';
import AppointmentsScreen from './screens/AppointmentsScreen';
import BookScreen from './screens/BookScreen';

const TabBar = () => {
  const { activeTab, setActiveTab, patient } = useApp();

  const tabs = [
    { id: 'symptoms', label: 'Symptoms', icon: 'ClipboardList' },
    { id: 'records', label: 'Records', icon: 'FileText' },
    { id: 'appointments', label: 'Appointments', icon: 'Calendar' },
    { id: 'book', label: 'Book', icon: 'Plus' }
  ];

  const icons = {
    ClipboardList: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
        <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
        <line x1="8" y1="10" x2="16" y2="10"/>
        <line x1="8" y1="14" x2="16" y2="14"/>
        <line x1="8" y1="18" x2="12" y2="18"/>
      </svg>
    ),
    FileText: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
        <line x1="10" y1="9" x2="8" y2="9"/>
      </svg>
    ),
    Calendar: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    ),
    Plus: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="16"/>
        <line x1="8" y1="12" x2="16" y2="12"/>
      </svg>
    )
  };

  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '100%',
      maxWidth: '390px',
      background: 'var(--color-surface)',
      borderTop: '1px solid var(--color-border)',
      display: 'flex',
      justifyContent: 'space-around',
      paddingBottom: 'env(safe-area-inset-bottom)',
      zIndex: 100
    }}>
      {tabs.map((tab) => {
        const IconComponent = icons[tab.icon];
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            aria-label={tab.label}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              padding: '12px 16px',
              minWidth: '72px',
              minHeight: '60px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: isActive ? 'var(--color-primary)' : 'var(--color-text-muted)',
              position: 'relative'
            }}
          >
            <IconComponent />
            <span style={{
              fontSize: 'var(--text-xs)',
              fontWeight: isActive ? '600' : '500'
            }}>
              {tab.label}
            </span>
            {isActive && (
              <div style={{
                position: 'absolute',
                top: '4px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '20px',
                height: '2px',
                background: 'var(--color-primary)',
                borderRadius: '1px'
              }} />
            )}
          </button>
        );
      })}
    </nav>
  );
};

const Header = () => {
  const { patient } = useApp();

  return (
    <header style={{
      padding: '16px 20px 12px',
      background: 'var(--color-surface)',
      borderBottom: '1px solid var(--color-border)',
      paddingTop: 'calc(16px + env(safe-area-inset-top))'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: 'var(--color-primary-dim)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--color-primary)',
          fontWeight: '600',
          fontSize: 'var(--text-md)'
        }}>
          {patient.name.charAt(0)}
        </div>
        <div>
          <p style={{
            fontSize: 'var(--text-sm)',
            color: 'var(--color-text-secondary)',
            margin: 0
          }}>
            Good morning,
          </p>
          <h1 style={{
            fontSize: 'var(--text-lg)',
            fontWeight: '600',
            color: 'var(--color-text-primary)',
            margin: 0,
            letterSpacing: '-0.01em'
          }}>
            {patient.name}
          </h1>
        </div>
      </div>
    </header>
  );
};

const MainContent = () => {
  const { activeTab } = useApp();

  return (
    <main style={{
      flex: 1,
      overflow: 'auto',
      paddingBottom: '80px'
    }}>
      {activeTab === 'symptoms' && <SymptomsScreen />}
      {activeTab === 'records' && <RecordsScreen />}
      {activeTab === 'appointments' && <AppointmentsScreen />}
      {activeTab === 'book' && <BookScreen />}
    </main>
  );
};

const AppContent = () => {
  const { activeTab } = useApp();

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100dvh'
    }}>
      {activeTab === 'symptoms' && <Header />}
      <MainContent />
      <TabBar />
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
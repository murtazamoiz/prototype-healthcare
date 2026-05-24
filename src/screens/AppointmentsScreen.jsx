import { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { doctorAvailability } from '../data/mockData';

const formatDateFull = (date) => {
  return date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
};

const formatDateShort = (date) => {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
};

const getDaysUntil = (date) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(date);
  target.setHours(0, 0, 0, 0);
  return Math.round((target - today) / (1000 * 60 * 60 * 24));
};

const ChevronIcon = ({ expanded }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{
      transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
      transition: 'transform 280ms ease-out',
      color: 'var(--color-text-muted)',
      flexShrink: 0
    }}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const RescheduleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="1 4 1 10 7 10" />
    <path d="M3.51 15a9 9 0 1 0 .49-3.37" />
  </svg>
);

const CancelIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const BottomSheet = ({ open, onClose, children }) => {
  const sheetRef = useRef(null);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.4)',
          zIndex: 200,
          animation: 'fadeIn 200ms ease-out'
        }}
      />
      <div
        ref={sheetRef}
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          maxWidth: '390px',
          margin: '0 auto',
          background: 'var(--color-surface)',
          borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0',
          boxShadow: 'var(--shadow-sheet)',
          zIndex: 201,
          padding: 'var(--space-5)',
          paddingBottom: 'calc(var(--space-5) + env(safe-area-inset-bottom))',
          animation: 'slideUp 320ms cubic-bezier(0.32, 0.72, 0, 1)'
        }}
      >
        <div style={{ width: '36px', height: '4px', background: 'var(--color-border)', borderRadius: '2px', margin: '0 auto var(--space-4)' }} />
        {children}
      </div>
      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { transform: translateY(100%) } to { transform: translateY(0) } }
      `}</style>
    </>
  );
};

const HeroCard = ({ appointment, expanded, onToggle, onReschedule, onCancel }) => {
  const daysUntil = getDaysUntil(appointment.date);
  const countdownLabel = daysUntil === 0 ? 'Today' : daysUntil === 1 ? 'Tomorrow' : `In ${daysUntil} days`;

  return (
    <div
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        padding: 'var(--space-5)',
        boxShadow: 'var(--shadow-card)',
        cursor: 'pointer',
        transition: 'background 0.15s'
      }}
      onClick={onToggle}
      onMouseEnter={e => e.currentTarget.style.background = 'var(--color-primary-dim)'}
      onMouseLeave={e => e.currentTarget.style.background = 'var(--color-surface)'}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-3)' }}>
        <span style={{
          fontSize: 'var(--text-xs)',
          fontWeight: '600',
          color: 'var(--color-primary)',
          background: 'var(--color-primary-dim)',
          padding: '3px 10px',
          borderRadius: 'var(--radius-pill)'
        }}>
          Next Appointment
        </span>
        {daysUntil <= 7 && (
          <span style={{
            fontSize: 'var(--text-xs)',
            fontWeight: '600',
            color: 'var(--color-text-secondary)'
          }}>
            {countdownLabel}
          </span>
        )}
      </div>

      <p style={{
        fontSize: 'var(--text-xl)',
        fontWeight: '600',
        color: 'var(--color-text-primary)',
        margin: '0 0 var(--space-1) 0',
        letterSpacing: '-0.01em'
      }}>
        {appointment.doctor.name}
      </p>
      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-4) 0' }}>
        {appointment.specialty}
      </p>

      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="1.5">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)', fontWeight: '500' }}>
            {formatDateFull(appointment.date)}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)', fontWeight: '500' }}>
            {appointment.time}
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'var(--space-4)', paddingTop: 'var(--space-3)', borderTop: '1px solid var(--color-border)' }}>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', margin: 0 }}>
          {appointment.location}
        </p>
        <ChevronIcon expanded={expanded} />
      </div>

      {expanded && (
        <div style={{ marginTop: 'var(--space-4)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)' }}>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-3) 0' }}>
            {appointment.location}
          </p>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-1) 0' }}>
            <strong>Qualification:</strong> {appointment.doctor.qualification} &middot; {appointment.doctor.experience} yrs experience
          </p>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-3) 0' }}>
            <strong>Appointment ref:</strong> {appointment.referenceNumber}
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
            <button
              onClick={(e) => { e.stopPropagation(); onReschedule(); }}
              style={{
                flex: 1,
                height: '44px',
                borderRadius: 'var(--radius-pill)',
                border: '1.5px solid var(--color-primary)',
                background: 'transparent',
                color: 'var(--color-primary)',
                fontSize: 'var(--text-sm)',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px'
              }}
            >
              <RescheduleIcon /> Reschedule
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onCancel(); }}
              style={{
                flex: 1,
                height: '44px',
                borderRadius: 'var(--radius-pill)',
                border: '1.5px solid var(--color-danger)',
                background: 'transparent',
                color: 'var(--color-danger)',
                fontSize: 'var(--text-sm)',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px'
              }}
            >
              <CancelIcon /> Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const CompactCard = ({ appointment, expanded, onToggle, onReschedule, onCancel }) => (
  <div
    onClick={onToggle}
    style={{
      background: 'var(--color-surface)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-md)',
      padding: 'var(--space-4)',
      cursor: 'pointer',
      transition: 'background 0.15s'
    }}
    onMouseEnter={e => e.currentTarget.style.background = 'var(--color-primary-dim)'}
    onMouseLeave={e => e.currentTarget.style.background = 'var(--color-surface)'}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--space-3)' }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontSize: 'var(--text-base)', fontWeight: '600', color: 'var(--color-text-primary)', margin: '0 0 2px 0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {appointment.doctor.name}
        </p>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', margin: '0 0 6px 0' }}>
          {appointment.specialty}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <span style={{
            fontSize: 'var(--text-xs)',
            fontWeight: '600',
            color: 'var(--color-primary)',
            background: 'var(--color-primary-dim)',
            padding: '2px 10px',
            borderRadius: 'var(--radius-pill)'
          }}>
            {formatDateShort(appointment.date)}
          </span>
          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
            {appointment.time}
          </span>
        </div>
      </div>
      <ChevronIcon expanded={expanded} />
    </div>

    {expanded && (
      <div style={{ marginTop: 'var(--space-4)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)' }}>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-1) 0' }}>
          {appointment.location}
        </p>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-1) 0' }}>
          <strong>Qualification:</strong> {appointment.doctor.qualification}
        </p>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-3) 0' }}>
          <strong>Ref:</strong> {appointment.referenceNumber}
        </p>
        <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
          <button
            onClick={(e) => { e.stopPropagation(); onReschedule(); }}
            style={{
              flex: 1,
              height: '44px',
              borderRadius: 'var(--radius-pill)',
              border: '1.5px solid var(--color-primary)',
              background: 'transparent',
              color: 'var(--color-primary)',
              fontSize: 'var(--text-sm)',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px'
            }}
          >
            <RescheduleIcon /> Reschedule
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onCancel(); }}
            style={{
              flex: 1,
              height: '44px',
              borderRadius: 'var(--radius-pill)',
              border: '1.5px solid var(--color-danger)',
              background: 'transparent',
              color: 'var(--color-danger)',
              fontSize: 'var(--text-sm)',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px'
            }}
          >
            <CancelIcon /> Cancel
          </button>
        </div>
      </div>
    )}
  </div>
);

const CancelSheet = ({ appointment, open, onClose, onConfirm }) => {
  if (!appointment) return null;
  return (
    <BottomSheet open={open} onClose={onClose}>
      <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: '600', color: 'var(--color-text-primary)', margin: '0 0 var(--space-4) 0', textAlign: 'center' }}>
        Cancel this appointment?
      </h3>
      <div style={{ background: 'var(--color-primary-dim)', borderRadius: 'var(--radius-md)', padding: 'var(--space-4)', marginBottom: 'var(--space-5)' }}>
        <p style={{ fontSize: 'var(--text-base)', fontWeight: '600', color: 'var(--color-text-primary)', margin: '0 0 4px 0' }}>
          {appointment.doctor.name}
        </p>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: '0 0 8px 0' }}>
          {appointment.specialty}
        </p>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)', margin: 0 }}>
          {formatDateFull(appointment.date)} &middot; {appointment.time}
        </p>
      </div>
      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', textAlign: 'center', marginBottom: 'var(--space-5)' }}>
        This action cannot be undone.
      </p>
      <button
        onClick={onConfirm}
        style={{
          width: '100%',
          height: '52px',
          borderRadius: 'var(--radius-pill)',
          border: 'none',
          background: 'var(--color-danger)',
          color: '#fff',
          fontSize: 'var(--text-base)',
          fontWeight: '600',
          cursor: 'pointer',
          marginBottom: 'var(--space-3)'
        }}
      >
        Yes, Cancel Appointment
      </button>
      <button
        onClick={onClose}
        style={{
          width: '100%',
          height: '52px',
          borderRadius: 'var(--radius-pill)',
          border: '1.5px solid var(--color-primary)',
          background: 'var(--color-surface)',
          color: 'var(--color-primary)',
          fontSize: 'var(--text-base)',
          fontWeight: '600',
          cursor: 'pointer'
        }}
      >
        Keep Appointment
      </button>
    </BottomSheet>
  );
};

const RescheduleSheet = ({ appointment, open, onClose, onConfirm }) => {
  const slots = appointment ? doctorAvailability[appointment.doctor.id] || [] : [];
  const [selectedSlot, setSelectedSlot] = useState(null);

  useEffect(() => {
    if (!open) setSelectedSlot(null);
  }, [open]);

  const groupedSlots = slots.reduce((acc, slot) => {
    if (!acc[slot.date]) acc[slot.date] = [];
    acc[slot.date].push(slot);
    return acc;
  }, {});

  return (
    <BottomSheet open={open} onClose={onClose}>
      <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: '600', color: 'var(--color-text-primary)', margin: '0 0 var(--space-1) 0', textAlign: 'center' }}>
        Reschedule Appointment
      </h3>
      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-4) 0', textAlign: 'center' }}>
        {appointment?.doctor.name} &middot; {appointment?.specialty}
      </p>

      <div style={{ maxHeight: '300px', overflowY: 'auto', marginBottom: 'var(--space-4)' }}>
        {Object.entries(groupedSlots).map(([date, dateSlots]) => (
          <div key={date} style={{ marginBottom: 'var(--space-4)' }}>
            <p style={{ fontSize: 'var(--text-xs)', fontWeight: '700', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 'var(--space-2)' }}>
              {date}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
              {dateSlots.map((slot) => (
                <button
                  key={slot.id}
                  onClick={() => setSelectedSlot(slot)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: 'var(--radius-sm)',
                    border: selectedSlot?.id === slot.id ? '1.5px solid var(--color-primary)' : '1.5px solid var(--color-border)',
                    background: selectedSlot?.id === slot.id ? 'var(--color-primary-dim)' : 'var(--color-surface)',
                    color: selectedSlot?.id === slot.id ? 'var(--color-primary)' : 'var(--color-text-primary)',
                    fontSize: 'var(--text-sm)',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  {slot.time}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={() => selectedSlot && onConfirm(selectedSlot)}
        disabled={!selectedSlot}
        style={{
          width: '100%',
          height: '52px',
          borderRadius: 'var(--radius-pill)',
          border: 'none',
          background: selectedSlot ? 'var(--color-primary)' : 'var(--color-border)',
          color: selectedSlot ? '#fff' : 'var(--color-text-muted)',
          fontSize: 'var(--text-base)',
          fontWeight: '600',
          cursor: selectedSlot ? 'pointer' : 'not-allowed',
          marginBottom: 'var(--space-3)'
        }}
      >
        Confirm Reschedule
      </button>
      <button
        onClick={onClose}
        style={{
          width: '100%',
          height: '52px',
          borderRadius: 'var(--radius-pill)',
          border: '1.5px solid var(--color-border)',
          background: 'var(--color-surface)',
          color: 'var(--color-text-secondary)',
          fontSize: 'var(--text-base)',
          fontWeight: '600',
          cursor: 'pointer'
        }}
      >
        Go Back
      </button>
    </BottomSheet>
  );
};



const EmptyState = ({ onBook }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-12) var(--space-6)', textAlign: 'center' }}>
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: 'var(--space-4)' }}>
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
    <p style={{ fontSize: 'var(--text-base)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-6) 0' }}>
      You have no upcoming appointments.
    </p>
    <button
      onClick={onBook}
      style={{
        height: '52px',
        padding: '0 var(--space-8)',
        borderRadius: 'var(--radius-pill)',
        border: 'none',
        background: 'var(--color-primary)',
        color: '#fff',
        fontSize: 'var(--text-base)',
        fontWeight: '600',
        cursor: 'pointer'
      }}
    >
      Book an Appointment
    </button>
  </div>
);

const AppointmentsScreen = () => {
  const { navigateToBook, appointments, cancelAppointment, updateAppointment } = useApp();
  const [expandedId, setExpandedId] = useState(null);
  const [cancelTarget, setCancelTarget] = useState(null);
  const [rescheduleTarget, setRescheduleTarget] = useState(null);
  const [cancelledNote, setCancelledNote] = useState(null);
  const [rescheduledBadge, setRescheduledBadge] = useState(null);

  const activeAppointments = appointments.filter(apt => apt._cancelled !== true);

  const handleCancelConfirm = () => {
    if (!cancelTarget) return;
    setCancelledNote({ id: cancelTarget.id, name: cancelTarget.doctor.name });
    cancelAppointment(cancelTarget.id);
    setExpandedId(null);
    setCancelTarget(null);
    setTimeout(() => setCancelledNote(null), 5000);
  };

  const handleRescheduleConfirm = (newSlot) => {
    if (!rescheduleTarget) return;
    updateAppointment(rescheduleTarget.id, {
      date: new Date(newSlot.dateValue + 'T00:00:00'),
      dateFormatted: newSlot.date,
      time: newSlot.time
    });
    setRescheduledBadge(rescheduleTarget.id);
    setExpandedId(null);
    setRescheduleTarget(null);
    setTimeout(() => setRescheduledBadge(null), 3000);
  };

  console.log('appointments:', appointments, 'active:', activeAppointments);
  if (activeAppointments.length === 0) {
    return (
      <div style={{ padding: 'var(--space-4)' }}>
        <EmptyState onBook={navigateToBook} />
      </div>
    );
  }

  const sorted = [...activeAppointments].sort((a, b) => new Date(a.date) - new Date(b.date));
  const hero = sorted[0];
  const others = sorted.slice(1);

  const handleToggle = (id) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  return (
    <div style={{ padding: 'var(--space-4)' }}>
      <div style={{ marginBottom: 'var(--space-5)' }}>
        <HeroCard
          appointment={hero}
          expanded={expandedId === hero.id}
          onToggle={() => handleToggle(hero.id)}
          onReschedule={() => setRescheduleTarget(hero)}
          onCancel={() => setCancelTarget(hero)}
        />
        {rescheduledBadge === hero.id && (
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-accent)', marginTop: 'var(--space-2)', textAlign: 'center', fontWeight: '500' }}>
            Appointment rescheduled
          </p>
        )}
      </div>

      {others.length > 0 && (
        <>
          <p style={{
            fontSize: 'var(--text-sm)',
            fontWeight: '700',
            color: 'var(--color-text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: 'var(--space-3)'
          }}>
            Also Upcoming
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {others.map(apt => (
              <div key={apt.id}>
                <CompactCard
                  appointment={apt}
                  expanded={expandedId === apt.id}
                  onToggle={() => handleToggle(apt.id)}
                  onReschedule={() => setRescheduleTarget(apt)}
                  onCancel={() => setCancelTarget(apt)}
                />
                {rescheduledBadge === apt.id && (
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-accent)', marginTop: 'var(--space-2)', textAlign: 'center', fontWeight: '500' }}>
                    Appointment rescheduled
                  </p>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {cancelledNote && (
        <div style={{
          marginTop: 'var(--space-4)',
          padding: 'var(--space-4)',
          background: '#FEF3E2',
          borderRadius: 'var(--radius-md)',
          animation: 'fadeIn 200ms ease-out'
        }}>
          <p style={{ fontSize: 'var(--text-sm)', color: '#A0620D', margin: 0 }}>
            Appointment with {cancelledNote.name} has been cancelled.
          </p>
        </div>
      )}

      <CancelSheet
        appointment={cancelTarget}
        open={!!cancelTarget}
        onClose={() => setCancelTarget(null)}
        onConfirm={handleCancelConfirm}
      />

      <RescheduleSheet
        appointment={rescheduleTarget}
        open={!!rescheduleTarget}
        onClose={() => setRescheduleTarget(null)}
        onConfirm={handleRescheduleConfirm}
      />
    </div>
  );
};

export default AppointmentsScreen;
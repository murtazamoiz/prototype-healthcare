import { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { doctors, specialties, doctorAvailability } from '../data/mockData';

const TOTAL_STEPS = 5;
const DAYS_TO_SHOW = 14;

const SPECIALTY_ICONS = {
  Endocrinology: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  ),
  Cardiology: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  'General Medicine': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
      <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
      <circle cx="20" cy="10" r="2" />
    </svg>
  ),
  'Pathology/Lab': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5V2" />
      <path d="M8.5 2h7" />
      <path d="M14.5 16h-5" />
    </svg>
  ),
  Radiology: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v4" />
      <path d="M12 18v4" />
      <path d="M2 12h4" />
      <path d="M18 12h4" />
    </svg>
  )
};

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const generateDates = () => {
  const dates = [];
  const today = new Date();
  for (let i = 0; i < DAYS_TO_SHOW; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push({
      date: d,
      dateValue: d.toISOString().split('T')[0],
      dayName: d.toLocaleDateString('en-GB', { weekday: 'short' }),
      dayNum: d.getDate(),
      monthName: d.toLocaleDateString('en-GB', { month: 'short' }),
      isToday: i === 0
    });
  }
  return dates;
};

const getDoctorSlots = (doctorId) => {
  const slots = doctorAvailability[doctorId] || [];
  const dates = generateDates();
  return dates.map(d => {
    const matchingSlot = slots.find(s => s.dateValue === d.dateValue);
    return {
      ...d,
      hasSlots: !!matchingSlot,
      slot: matchingSlot || null
    };
  });
};

const ProgressBar = ({ step }) => (
  <div style={{ padding: 'var(--space-4) var(--space-5)', background: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
      <p style={{ fontSize: 'var(--text-sm)', fontWeight: '600', color: 'var(--color-text-secondary)', margin: 0, minWidth: '40px' }}>
        Step {step} of {TOTAL_STEPS}
      </p>
      <div style={{ flex: 1, height: '4px', background: 'var(--color-border)', borderRadius: '2px', overflow: 'hidden' }}>
        <div style={{ width: `${(step / TOTAL_STEPS) * 100}%`, height: '100%', background: 'var(--color-primary)', borderRadius: '2px', transition: 'width 300ms ease-out' }} />
      </div>
    </div>
  </div>
);

const Step1Specialty = ({ onSelect }) => {
  const { bookingFilter } = useApp();
  const [selected, setSelected] = useState(null);
  const displaySelected = selected ?? bookingFilter;

  useEffect(() => {
    if (selected) {
      const t = setTimeout(() => onSelect(selected), 400);
      return () => clearTimeout(t);
    }
  }, [selected, onSelect]);

  const getDoctorCount = (specialtyName) => {
    return doctors.filter(d => d.specialty === specialtyName).length;
  };

  return (
    <div style={{ padding: 'var(--space-5)' }}>
      <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: '600', color: 'var(--color-text-primary)', margin: '0 0 var(--space-2) 0', letterSpacing: '-0.01em' }}>
        What type of specialist do you need?
      </h2>
      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-6) 0' }}>
        Select a specialty to find available doctors.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
        {specialties.map((s) => {
          const count = getDoctorCount(s.name);
          const isSelected = displaySelected === s.name;
          return (
            <button
              key={s.id}
              onClick={() => setSelected(s.name)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-3)',
                padding: 'var(--space-4)',
                borderRadius: 'var(--radius-md)',
                border: isSelected ? '1.5px solid var(--color-primary)' : '1.5px solid var(--color-border)',
                background: isSelected ? 'var(--color-primary-dim)' : 'var(--color-surface)',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.2s'
              }}
            >
              <span style={{ color: isSelected ? 'var(--color-primary)' : 'var(--color-text-muted)' }}>
                {SPECIALTY_ICONS[s.name]}
              </span>
              <span style={{ flex: 1, fontSize: 'var(--text-base)', fontWeight: '600', color: isSelected ? 'var(--color-primary)' : 'var(--color-text-primary)' }}>
                {s.name}
              </span>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
                {count} doctor{count !== 1 ? 's' : ''}
              </span>
              {isSelected && (
                <span style={{ color: 'var(--color-primary)' }}>
                  <CheckIcon />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const Step2Doctor = ({ specialty, selectedDoctor, onSelect, onBack }) => {
  const [doctorExpanded, setDoctorExpanded] = useState(null);
  const doctorsInSpecialty = doctors.filter(d => d.specialty === specialty);

  return (
    <div style={{ padding: 'var(--space-5)' }}>
      <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: '600', color: 'var(--color-text-primary)', margin: '0 0 var(--space-2) 0', letterSpacing: '-0.01em' }}>
        Choose your doctor
      </h2>
      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-5) 0' }}>
        {specialty} specialists available for booking.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginBottom: 'var(--space-6)' }}>
        {doctorsInSpecialty.map((doctor) => {
          const isSelected = selectedDoctor?.id === doctor.id;
          const isExpanded = doctorExpanded === doctor.id;
          return (
            <div
              key={doctor.id}
              onClick={() => onSelect(doctor)}
              style={{
                padding: 'var(--space-4)',
                borderRadius: 'var(--radius-md)',
                border: isSelected ? '1.5px solid var(--color-primary)' : '1.5px solid var(--color-border)',
                background: isSelected ? 'var(--color-primary-dim)' : 'var(--color-surface)',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 'var(--text-base)', fontWeight: '600', color: isSelected ? 'var(--color-primary)' : 'var(--color-text-primary)', margin: '0 0 2px 0' }}>
                    {doctor.name}
                  </p>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: '0 0 2px 0' }}>
                    {doctor.qualification} &middot; {doctor.experience} years
                  </p>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', margin: 0 }}>
                    {doctor.hospital}
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: 'var(--text-sm)', fontWeight: '600', color: 'var(--color-text-primary)', margin: 0 }}>{doctor.rating}</p>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', margin: 0 }}>{doctor.reviewCount} reviews</p>
                  </div>
                  {isSelected && (
                    <span style={{ color: 'var(--color-primary)' }}>
                      <CheckIcon />
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <button
        onClick={onBack}
        style={{
          width: '100%',
          height: '52px',
          borderRadius: 'var(--radius-pill)',
          border: '1.5px solid var(--color-border)',
          background: 'var(--color-surface)',
          color: 'var(--color-text-secondary)',
          fontSize: 'var(--text-base)',
          fontWeight: '600',
          cursor: 'pointer',
          marginBottom: 'var(--space-2)'
        }}
      >
        Back
      </button>
    </div>
  );
};

const Step3DateTime = ({ doctor, selectedDate, selectedSlot, onSelect, onBack, onBook, canBook }) => {
  const dates = generateDates();
  const doctorSlots = getDoctorSlots(doctor.id);
  const stripRef = useRef(null);
  const [nextAvailableNote, setNextAvailableNote] = useState(null);

  const hasAvailableSlots = (d) => doctorSlots.find(dd => dd.dateValue === d.dateValue)?.hasSlots || false;

  useEffect(() => {
    if (!selectedDate) {
      const firstAvailable = doctorSlots.find(d => d.hasSlots);
      if (firstAvailable) {
        const el = document.getElementById(`date-${firstAvailable.dateValue}`);
        if (el && stripRef.current) {
          el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      }
    }
  }, []);

  useEffect(() => {
    if (!selectedDate) {
      const firstAvailable = doctorSlots.find(d => d.hasSlots);
      if (firstAvailable) {
        const daysUntil = Math.round((firstAvailable.date - new Date()) / (1000 * 60 * 60 * 24));
        if (daysUntil > 7) {
          setNextAvailableNote(`Next available slot on ${firstAvailable.date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}`);
        } else {
          setNextAvailableNote(null);
        }
      }
    }
  }, [selectedDate]);

  const slotsForDate = selectedDate
    ? doctorSlots.find(d => d.dateValue === selectedDate)?.slot
      ? [doctorSlots.find(d => d.dateValue === selectedDate).slot]
      : []
    : [];

  return (
    <div style={{ padding: 'var(--space-5)' }}>
      <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: '600', color: 'var(--color-text-primary)', margin: '0 0 var(--space-2) 0', letterSpacing: '-0.01em' }}>
        Select a date and time
      </h2>
      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-4) 0' }}>
        {doctor.name}
      </p>

      <div
        ref={stripRef}
        style={{
          display: 'flex',
          gap: 'var(--space-2)',
          overflowX: 'auto',
          paddingBottom: 'var(--space-3)',
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none'
        }}
      >
        {doctorSlots.map((d) => {
          const isSelected = selectedDate === d.dateValue;
          const hasSlots = d.hasSlots;
          return (
            <button
              key={d.dateValue}
              id={`date-${d.dateValue}`}
              onClick={() => hasSlots && onSelect('date', d.dateValue)}
              style={{
                flexShrink: 0,
                width: '56px',
                padding: 'var(--space-2) 0',
                borderRadius: 'var(--radius-md)',
                border: isSelected ? '1.5px solid var(--color-primary)' : '1.5px solid var(--color-border)',
                background: isSelected ? 'var(--color-primary)' : hasSlots ? 'var(--color-surface)' : 'var(--color-bg)',
                cursor: hasSlots ? 'pointer' : 'not-allowed',
                opacity: hasSlots ? 1 : 0.4,
                scrollSnapAlign: 'center',
                transition: 'all 0.2s'
              }}
            >
              <p style={{ fontSize: 'var(--text-xs)', fontWeight: '600', color: isSelected ? '#fff' : 'var(--color-text-muted)', margin: '0 0 2px 0' }}>
                {d.dayName}
              </p>
              <p style={{ fontSize: 'var(--text-md)', fontWeight: '700', color: isSelected ? '#fff' : 'var(--color-text-primary)', margin: 0 }}>
                {d.dayNum}
              </p>
              <p style={{ fontSize: 'var(--text-xs)', color: isSelected ? 'rgba(255,255,255,0.8)' : 'var(--color-text-muted)', margin: '2px 0 0 0' }}>
                {d.monthName}
              </p>
              {d.isToday && (
                <p style={{ fontSize: '9px', fontWeight: '700', color: isSelected ? '#fff' : 'var(--color-primary)', margin: '2px 0 0 0' }}>
                  TODAY
                </p>
              )}
            </button>
          );
        })}
      </div>

      {nextAvailableNote && !selectedDate && (
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', textAlign: 'center', marginBottom: 'var(--space-4)', fontStyle: 'italic' }}>
          {nextAvailableNote}
        </p>
      )}

      {selectedDate && slotsForDate.length > 0 && (
        <div style={{ marginTop: 'var(--space-4)' }}>
          <p style={{ fontSize: 'var(--text-sm)', fontWeight: '600', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Available times
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
            {slotsForDate.map((slot) => {
              const isSelected = selectedSlot?.id === slot?.id;
              return (
                <button
                  key={slot.id}
                  onClick={() => onSelect('slot', slot)}
                  style={{
                    padding: '10px 18px',
                    borderRadius: 'var(--radius-sm)',
                    border: isSelected ? '1.5px solid var(--color-primary)' : '1.5px solid var(--color-border)',
                    background: isSelected ? 'var(--color-primary-dim)' : 'var(--color-surface)',
                    color: isSelected ? 'var(--color-primary)' : 'var(--color-text-primary)',
                    fontSize: 'var(--text-sm)',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  {slot.time}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {selectedDate && (
        <div style={{ marginTop: 'var(--space-5)' }}>
          <button
            onClick={onBook}
            disabled={!canBook}
            style={{
              width: '100%',
              height: '52px',
              borderRadius: 'var(--radius-pill)',
              border: 'none',
              background: canBook ? 'var(--color-primary)' : 'var(--color-border)',
              color: canBook ? '#fff' : 'var(--color-text-muted)',
              fontSize: 'var(--text-base)',
              fontWeight: '600',
              cursor: canBook ? 'pointer' : 'not-allowed',
              marginBottom: 'var(--space-3)'
            }}
          >
            Book Appointment
          </button>
        </div>
      )}

      <button
        onClick={onBack}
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
        Back
      </button>
    </div>
  );
};

const Step4Confirm = ({ specialty, doctor, dateValue, slot, onConfirm, onBack }) => {
  const dateObj = new Date(dateValue + 'T00:00:00');
  const dateFormatted = dateObj.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div style={{ padding: 'var(--space-5)' }}>
      <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: '600', color: 'var(--color-text-primary)', margin: '0 0 var(--space-2) 0', letterSpacing: '-0.01em' }}>
        Review your appointment
      </h2>
      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-5) 0' }}>
        Please confirm the details below before booking.
      </p>

      <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: 'var(--space-4)', marginBottom: 'var(--space-5)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          <div>
            <p style={{ fontSize: 'var(--text-xs)', fontWeight: '600', color: 'var(--color-text-muted)', margin: '0 0 2px 0', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Specialty</p>
            <p style={{ fontSize: 'var(--text-base)', color: 'var(--color-text-primary)' }}>{specialty}</p>
          </div>
          <div style={{ height: '1px', background: 'var(--color-border)' }} />
          <div>
            <p style={{ fontSize: 'var(--text-xs)', fontWeight: '600', color: 'var(--color-text-muted)', margin: '0 0 2px 0', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Doctor</p>
            <p style={{ fontSize: 'var(--text-base)', fontWeight: '600', color: 'var(--color-text-primary)' }}>{doctor.name}</p>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{doctor.qualification}</p>
          </div>
          <div style={{ height: '1px', background: 'var(--color-border)' }} />
          <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 'var(--text-xs)', fontWeight: '600', color: 'var(--color-text-muted)', margin: '0 0 2px 0', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Date</p>
              <p style={{ fontSize: 'var(--text-base)', color: 'var(--color-text-primary)' }}>{dateFormatted}</p>
            </div>
            <div>
              <p style={{ fontSize: 'var(--text-xs)', fontWeight: '600', color: 'var(--color-text-muted)', margin: '0 0 2px 0', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Time</p>
              <p style={{ fontSize: 'var(--text-base)', color: 'var(--color-text-primary)' }}>{slot?.time}</p>
            </div>
          </div>
          <div style={{ height: '1px', background: 'var(--color-border)' }} />
          <div>
            <p style={{ fontSize: 'var(--text-xs)', fontWeight: '600', color: 'var(--color-text-muted)', margin: '0 0 2px 0', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Location</p>
            <p style={{ fontSize: 'var(--text-base)', color: 'var(--color-text-primary)' }}>Clinic Block A, Room 204</p>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>Estimated duration: 30 minutes</p>
          </div>
        </div>
      </div>

      <button
        onClick={onConfirm}
        style={{
          width: '100%',
          height: '52px',
          borderRadius: 'var(--radius-pill)',
          border: 'none',
          background: 'var(--color-primary)',
          color: '#fff',
          fontSize: 'var(--text-base)',
          fontWeight: '600',
          cursor: 'pointer',
          marginBottom: 'var(--space-3)'
        }}
      >
        Confirm Appointment
      </button>
      <button
        onClick={onBack}
        style={{
          width: '100%',
          height: '44px',
          borderRadius: 'var(--radius-pill)',
          border: 'none',
          background: 'transparent',
          color: 'var(--color-primary)',
          fontSize: 'var(--text-sm)',
          fontWeight: '600',
          cursor: 'pointer',
          textDecoration: 'underline'
        }}
      >
        Change something
      </button>
    </div>
  );
};

const Step5Confirmation = ({ appointment, onDone }) => {
  const refNum = `APT-2026-${Date.now().toString().slice(-4)}`;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
  }, []);

  const dateObj = new Date(appointment.dateValue + 'T00:00:00');
  const dateFormatted = dateObj.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', padding: 'var(--space-6)', textAlign: 'center' }}>
      <div
        style={{
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          background: '#E6F7F1',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 'var(--space-5)',
          color: '#0D7A55',
          transform: visible ? 'scale(1)' : 'scale(0)',
          opacity: visible ? 1 : 0,
          transition: 'transform 200ms ease-out, opacity 200ms ease-out'
        }}
      >
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>

      <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: '600', color: 'var(--color-text-primary)', margin: '0 0 var(--space-2) 0', letterSpacing: '-0.01em' }}>
        Appointment Booked
      </h2>
      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', margin: '0 0 var(--space-5) 0' }}>
        Reference: {refNum}
      </p>

      <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: 'var(--space-4)', width: '100%', marginBottom: 'var(--space-5)' }}>
        <p style={{ fontSize: 'var(--text-base)', fontWeight: '600', color: 'var(--color-text-primary)', margin: '0 0 2px 0' }}>{appointment.doctorName}</p>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-3) 0' }}>{appointment.specialty}</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-3)' }}>
          <div>
            <p style={{ fontSize: 'var(--text-xs)', fontWeight: '600', color: 'var(--color-text-muted)', margin: '0 0 2px 0' }}>DATE</p>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)' }}>{dateFormatted}</p>
          </div>
          <div>
            <p style={{ fontSize: 'var(--text-xs)', fontWeight: '600', color: 'var(--color-text-muted)', margin: '0 0 2px 0' }}>TIME</p>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)' }}>{appointment.slotTime}</p>
          </div>
        </div>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', margin: 0 }}>Clinic Block A, Room 204</p>
      </div>

      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-6) 0', lineHeight: 1.6 }}>
        You'll receive a reminder 24 hours before your appointment. Arrive 10 minutes early with your patient ID card.
      </p>

      <button
        onClick={onDone}
        style={{
          width: '100%',
          maxWidth: '300px',
          height: '52px',
          borderRadius: 'var(--radius-pill)',
          border: 'none',
          background: 'var(--color-primary)',
          color: '#fff',
          fontSize: 'var(--text-base)',
          fontWeight: '600',
          cursor: 'pointer'
        }}
      >
        Back to Home
      </button>
    </div>
  );
};

const BookingConfirmPopup = ({ appointment, open, onClose }) => {
  if (!open || !appointment) return null;

  const dateObj = new Date(appointment.dateValue + 'T00:00:00');
  const dateFormatted = dateObj.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.4)',
          zIndex: 200
        }}
      />
      <div style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '90%',
        maxWidth: '340px',
        background: 'var(--color-surface)',
        borderRadius: 'var(--radius-lg)',
        padding: 'var(--space-5)',
        zIndex: 201,
        boxShadow: 'var(--shadow-sheet)'
      }}>
        <div style={{
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          background: '#E6F7F1',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto var(--space-4)',
          color: '#0D7A55'
        }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: '600', color: 'var(--color-text-primary)', margin: '0 0 var(--space-4) 0', textAlign: 'center' }}>
          Appointment Booked Successfully!
        </h3>

        <div style={{ background: 'var(--color-primary-dim)', borderRadius: 'var(--radius-md)', padding: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
          <p style={{ fontSize: 'var(--text-base)', fontWeight: '600', color: 'var(--color-primary)', margin: '0 0 4px 0', textAlign: 'center' }}>
            {appointment.doctorName}
          </p>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: '0 0 12px 0', textAlign: 'center' }}>
            {appointment.specialty}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-4)' }}>
            <div>
              <p style={{ fontSize: 'var(--text-xs)', fontWeight: '600', color: 'var(--color-text-muted)', margin: '0 0 2px 0', textAlign: 'center' }}>DATE</p>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)', textAlign: 'center' }}>{dateFormatted}</p>
            </div>
            <div>
              <p style={{ fontSize: 'var(--text-xs)', fontWeight: '600', color: 'var(--color-text-muted)', margin: '0 0 2px 0', textAlign: 'center' }}>TIME</p>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)', textAlign: 'center' }}>{appointment.slotTime}</p>
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          style={{
            width: '100%',
            height: '52px',
            borderRadius: 'var(--radius-pill)',
            border: 'none',
            background: 'var(--color-primary)',
            color: '#fff',
            fontSize: 'var(--text-base)',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          Done
        </button>
      </div>
    </>
  );
};

const BookScreen = () => {
  const { setActiveTab, setBookingFilter, addAppointment } = useApp();
  const [step, setStep] = useState(1);
  const [showConfirmPopup, setShowConfirmPopup] = useState(false);
  const [pendingAppointment, setPendingAppointment] = useState(null);
  const [selections, setSelections] = useState({
    specialty: null,
    doctor: null,
    dateValue: null,
    slot: null,
    dateFormatted: null
  });

  useEffect(() => {
    return () => setBookingFilter(null);
  }, [setBookingFilter]);

  const handleSpecialtySelect = (specialty) => {
    setSelections(prev => ({ ...prev, specialty }));
    setStep(2);
  };

  const handleDoctorSelect = (doctor) => {
    setSelections(prev => ({ ...prev, doctor }));
    setStep(3);
  };

  const handleDateSlotSelect = (type, value) => {
    if (type === 'date') {
      const dateObj = new Date(value + 'T00:00:00');
      const dateFormatted = dateObj.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
      setSelections(prev => ({ ...prev, dateValue: value, dateFormatted, slot: null }));
    } else if (type === 'slot') {
      setSelections(prev => ({ ...prev, slot: value }));
    }
  };

  const handleBookAppointment = () => {
    const refNum = `APT-2026-${Date.now().toString().slice(-4)}`;
    const newAppointment = {
      id: `apt-${Date.now()}`,
      date: new Date(selections.dateValue + 'T00:00:00'),
      dateFormatted: selections.dateFormatted,
      time: selections.slot?.time || '',
      doctor: selections.doctor,
      specialty: selections.specialty,
      location: 'Clinic Block A, Room 204',
      reason: 'New Appointment',
      referenceNumber: refNum
    };
    addAppointment(newAppointment);
    setPendingAppointment({
      doctorName: selections.doctor?.name,
      specialty: selections.specialty,
      dateValue: selections.dateValue,
      slotTime: selections.slot?.time
    });
    setShowConfirmPopup(true);
  };

  const handlePopupClose = () => {
    setShowConfirmPopup(false);
    setSelections({ specialty: null, doctor: null, dateValue: null, slot: null, dateFormatted: null });
    setStep(1);
    setActiveTab('appointments');
  };

  const goBack = (targetStep) => {
    if (targetStep === 1) {
      setSelections(prev => ({ ...prev, specialty: null }));
    } else if (targetStep === 2) {
      setSelections(prev => ({ ...prev, doctor: null }));
    } else if (targetStep === 3) {
      setSelections(prev => ({ ...prev, dateValue: null, slot: null }));
    }
    setStep(targetStep);
  };

  return (
    <div style={{ minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      {step < 5 && <ProgressBar step={step} />}

      {step === 1 && (
        <Step1Specialty onSelect={handleSpecialtySelect} />
      )}

      {step === 2 && (
        <Step2Doctor
          specialty={selections.specialty}
          selectedDoctor={selections.doctor}
          onSelect={handleDoctorSelect}
          onBack={() => goBack(1)}
        />
      )}

      {step === 3 && (
        <Step3DateTime
          doctor={selections.doctor}
          selectedDate={selections.dateValue}
          selectedSlot={selections.slot}
          onSelect={handleDateSlotSelect}
          onBack={() => goBack(2)}
          onBook={handleBookAppointment}
          canBook={!!selections.slot}
        />
      )}

      {step === 4 && (
        <Step4Confirm
          specialty={selections.specialty}
          doctor={selections.doctor}
          dateValue={selections.dateValue}
          slot={selections.slot}
          onConfirm={() => {}}
          onBack={() => setStep(1)}
        />
      )}

      {step === 5 && (
        <Step5Confirmation
          appointment={{
            doctorName: selections.doctor?.name,
            specialty: selections.specialty,
            dateValue: selections.dateValue,
            slotTime: selections.slot?.time
          }}
          onDone={handlePopupClose}
        />
      )}

      <BookingConfirmPopup
        appointment={pendingAppointment}
        open={showConfirmPopup}
        onClose={handlePopupClose}
      />
    </div>
  );
};

export default BookScreen;
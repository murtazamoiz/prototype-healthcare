import { useState } from 'react';
import { pastVisits, prescriptions, labReports, patient } from '../data/mockData';

const formatDateFull = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
};

const formatDateShort = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
};

const getYearRange = (records, dateField = 'date') => {
  if (!records.length) return '';
  const years = records.map(r => new Date(r[dateField]).getFullYear());
  const min = Math.min(...years);
  const max = Math.max(...years);
  if (min === max) return `${min}`;
  return `${max - min} years of records`;
};

const groupByMonthYear = (records, dateField = 'date') => {
  const grouped = {};
  records.forEach(record => {
    const date = new Date(record[dateField]);
    const key = `${date.toLocaleDateString('en-GB', { month: 'long' })} ${date.getFullYear()}`;
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(record);
  });
  const sortedKeys = Object.keys(grouped).sort((a, b) => {
    const dateA = new Date(a.split(' ').slice(0, -1).join(' ') + ' 1 ' + a.split(' ').slice(-1)[0]);
    const dateB = new Date(b.split(' ').slice(0, -1).join(' ') + ' 1 ' + b.split(' ').slice(-1)[0]);
    return dateB - dateA;
  });
  return sortedKeys.map(key => ({ label: key, records: grouped[key] }));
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

const OutcomeBadge = ({ outcome }) => {
  const isFollowUp = outcome?.toLowerCase().includes('follow');
  const isReviewed = outcome?.toLowerCase().includes('normal') || outcome?.toLowerCase().includes('continue');
  let label = 'Reviewed';
  let bg = 'var(--color-primary-dim)';
  let color = 'var(--color-primary)';
  if (isFollowUp) {
    label = 'Follow-up';
    bg = '#FEF3E2';
    color = '#A0620D';
  }
  return (
    <span style={{
      display: 'inline-block',
      padding: '2px 10px',
      borderRadius: 'var(--radius-pill)',
      fontSize: 'var(--text-xs)',
      fontWeight: '600',
      background: bg,
      color: color
    }}>
      {label}
    </span>
  );
};

const StatusBadge = ({ status }) => {
  const isActive = status === 'active';
  return (
    <span style={{
      display: 'inline-block',
      padding: '2px 10px',
      borderRadius: 'var(--radius-pill)',
      fontSize: 'var(--text-xs)',
      fontWeight: '600',
      background: isActive ? '#E6F7F1' : '#F0F0F0',
      color: isActive ? '#0D7A55' : 'var(--color-text-muted)'
    }}>
      {isActive ? 'Active' : 'Completed'}
    </span>
  );
};

const FlagBadge = ({ count, status }) => {
  if (status === 'normal') {
    return (
      <span style={{
        display: 'inline-block',
        padding: '2px 10px',
        borderRadius: 'var(--radius-pill)',
        fontSize: 'var(--text-xs)',
        fontWeight: '600',
        background: '#E6F7F1',
        color: '#0D7A55'
      }}>
        All normal
      </span>
    );
  }
  return (
    <span style={{
      display: 'inline-block',
      padding: '2px 10px',
      borderRadius: 'var(--radius-pill)',
      fontSize: 'var(--text-xs)',
      fontWeight: '600',
      background: '#FEF3E2',
      color: '#A0620D'
    }}>
      {count} flagged
    </span>
  );
};

const RecordCard = ({ children, expanded, onToggle, borderColor }) => (
  <div
    onClick={onToggle}
    style={{
      background: 'var(--color-surface)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-md)',
      padding: 'var(--space-4)',
      cursor: 'pointer',
      transition: 'background 0.15s',
      borderLeft: borderColor ? `3px solid ${borderColor}` : undefined
    }}
    onMouseEnter={e => e.currentTarget.style.background = 'var(--color-primary-dim)'}
    onMouseLeave={e => e.currentTarget.style.background = 'var(--color-surface)'}
  >
    {children}
  </div>
);

const TimelineSection = ({ groups, renderCard, emptyMessage }) => {
  if (!groups.length) {
    return (
      <div style={{ padding: 'var(--space-8)', textAlign: 'center' }}>
        <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', paddingLeft: 'var(--space-6)' }}>
      <div style={{
        position: 'absolute',
        left: '7px',
        top: '8px',
        bottom: '40px',
        width: '1px',
        background: 'var(--color-border)'
      }} />
      {groups.map((group, gi) => (
        <div key={group.label} style={{ marginBottom: 'var(--space-6)' }}>
          <p style={{
            fontSize: 'var(--text-sm)',
            fontWeight: '700',
            color: 'var(--color-text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: 'var(--space-3)',
            marginLeft: 'var(--space-1)'
          }}>
            {group.label}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {group.records.map((record, ri) => (
              <div key={record.id} style={{ position: 'relative' }}>
                <div style={{
                  position: 'absolute',
                  left: '-21px',
                  top: '16px',
                  width: '9px',
                  height: '9px',
                  borderRadius: '50%',
                  background: 'var(--color-primary)',
                  border: '2px solid var(--color-surface)'
                }} />
                {renderCard(record, gi, ri)}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

const VisitsTab = () => {
  const [expandedId, setExpandedId] = useState(null);
  const grouped = groupByMonthYear(pastVisits);

  const renderCard = (visit) => {
    const isExpanded = expandedId === visit.id;
    return (
      <RecordCard
        expanded={isExpanded}
        onToggle={() => setExpandedId(isExpanded ? null : visit.id)}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: '0 0 4px 0' }}>
              {formatDateShort(visit.date)}
            </p>
            <p style={{ fontSize: 'var(--text-md)', fontWeight: '600', color: 'var(--color-text-primary)', margin: '0 0 2px 0' }}>
              {visit.doctor.name}
            </p>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: '0 0 6px 0' }}>
              {visit.doctor.specialty}
            </p>
            <p style={{ fontSize: 'var(--text-base)', color: 'var(--color-text-primary)', margin: '0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {visit.reason}
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
            <OutcomeBadge outcome={visit.outcome} />
            <ChevronIcon expanded={isExpanded} />
          </div>
        </div>
        {isExpanded && (
          <div style={{ marginTop: 'var(--space-4)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)' }}>
            <p style={{ fontSize: 'var(--text-base)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-3) 0', lineHeight: 1.5 }}>
              {visit.outcome}
            </p>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-3) 0' }}>
              <strong>Next follow-up:</strong> {visit.followUp}
            </p>
            {visit.prescriptions?.length > 0 && (
              <div>
                <p style={{ fontSize: 'var(--text-sm)', fontWeight: '600', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-2) 0' }}>
                  Prescribed:
                </p>
                <ul style={{ margin: 0, paddingLeft: 'var(--space-4)', color: 'var(--color-text-primary)' }}>
                  {visit.prescriptions.map((rx, i) => (
                    <li key={i} style={{ fontSize: 'var(--text-sm)', marginBottom: '2px' }}>{rx}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </RecordCard>
    );
  };

  return <TimelineSection groups={grouped} renderCard={renderCard} emptyMessage="No visit records yet." />;
};

const PrescriptionsTab = () => {
  const [expandedId, setExpandedId] = useState(null);
  const grouped = groupByMonthYear(prescriptions, 'startDate');

  const drugInfo = {
    Metformin: { drugClass: 'Biguanide / Antidiabetic', instructions: 'Take with meals to reduce stomach upset', interactions: [] },
    Amlodipine: { drugClass: 'Calcium Channel Blocker / Antihypertensive', instructions: 'May cause dizziness. Avoid grapefruit juice.', interactions: [] },
    Levothyroxine: { drugClass: 'Thyroid Hormone', instructions: 'Take on empty stomach, 30 min before breakfast', interactions: ['Ferrous sulfate (iron) reduces absorption — take 4 hours apart'] },
    Atorvastatin: { drugClass: 'Statin / Lipid-lowering', instructions: 'Take at bedtime for best effect. Avoid grapefruit.', interactions: ['May interact with Amlodipine — liver function monitored'] },
    'Vitamin D3': { drugClass: 'Vitamin Supplement', instructions: 'Take with a fatty meal for better absorption', interactions: [] }
  };

  const renderCard = (rx) => {
    const isExpanded = expandedId === rx.id;
    const info = drugInfo[rx.drugName] || { drugClass: '', instructions: '', interactions: [] };
    const hasAllergyInteraction = info.interactions.length > 0;

    return (
      <RecordCard
        expanded={isExpanded}
        onToggle={() => setExpandedId(isExpanded ? null : rx.id)}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 'var(--text-md)', fontWeight: '600', color: 'var(--color-text-primary)', margin: '0 0 2px 0' }}>
              {rx.drugName}
            </p>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: '0 0 6px 0' }}>
              {rx.dosage} &middot; {rx.frequency}
            </p>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', margin: 0 }}>
              {rx.prescribingDoctor.name}
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
            <StatusBadge status={rx.status} />
            <ChevronIcon expanded={isExpanded} />
          </div>
        </div>
        {isExpanded && (
          <div style={{ marginTop: 'var(--space-4)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)' }}>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-3) 0' }}>
              <strong>Started:</strong> {formatDateFull(rx.startDate)}{rx.endDate ? ` &mdash; ${formatDateFull(rx.endDate)}` : ''}
            </p>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-2) 0' }}>
              <strong>Instructions:</strong> {info.instructions}
            </p>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-3) 0' }}>
              <strong>Drug class:</strong> {info.drugClass}
            </p>
            {hasAllergyInteraction && (
              <div style={{ background: '#FEF3E2', padding: 'var(--space-3)', borderRadius: 'var(--radius-sm)' }}>
                <p style={{ fontSize: 'var(--text-sm)', color: '#A0620D', margin: 0 }}>
                  <strong>Note:</strong> {info.interactions.join(' ')}
                </p>
              </div>
            )}
          </div>
        )}
      </RecordCard>
    );
  };

  return <TimelineSection groups={grouped} renderCard={renderCard} emptyMessage="No prescription records yet." />;
};

const LabReportsTab = () => {
  const [expandedId, setExpandedId] = useState(null);
  const grouped = groupByMonthYear(labReports);

  const flagCount = (values) => values.filter(v => v.status !== 'normal').length;
  const flagStatus = (values) => {
    const count = flagCount(values);
    if (count === 0) return 'normal';
    if (values.some(v => v.status === 'critical')) return 'critical';
    return 'flagged';
  };

  const getInterpretation = (report) => {
    const flagged = report.values.filter(v => v.status === 'flagged' || v.status === 'critical');
    if (flagged.length === 0) return null;
    if (report.type.includes('Metabolic') && flagged.some(v => v.name === 'HbA1c')) {
      return 'HbA1c above target — discussed with Dr. Mehta at next appointment';
    }
    if (report.type.includes('Lipid') && flagged.some(v => v.name === 'LDL Cholesterol')) {
      return 'LDL cholesterol above recommended range — lifestyle modifications advised';
    }
    if (report.type.includes('Blood') && flagged.some(v => v.name.includes('Vitamin D'))) {
      return 'Vitamin D deficiency — supplementation started by Dr. Rao';
    }
    return null;
  };

  const getValueDirection = (value, refRange) => {
    if (value.status === 'normal') return null;
    const refMatch = refRange.match(/([\d.]+)/);
    if (!refMatch) return null;
    const refVal = parseFloat(refMatch[1]);
    const val = parseFloat(value.value);
    if (isNaN(refVal) || isNaN(val)) return null;
    if (val > refVal) return 'High';
    if (val < refVal) return 'Low';
    return null;
  };

  const renderCard = (report) => {
    const isExpanded = expandedId === report.id;
    const status = flagStatus(report.values);
    const count = flagCount(report.values);
    const interpretation = getInterpretation(report);

    return (
      <RecordCard
        expanded={isExpanded}
        onToggle={() => setExpandedId(isExpanded ? null : report.id)}
        borderColor={status === 'critical' ? 'var(--color-danger)' : status === 'flagged' ? 'var(--color-warning)' : undefined}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: '0 0 4px 0' }}>
              {formatDateFull(report.date)}
            </p>
            <p style={{ fontSize: 'var(--text-base)', fontWeight: '600', color: 'var(--color-text-primary)', margin: '0 0 2px 0' }}>
              {report.type}
            </p>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', margin: 0 }}>
              Ordered by {report.doctor.name}
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
            <FlagBadge count={count} status={status} />
            <ChevronIcon expanded={isExpanded} />
          </div>
        </div>
        {isExpanded && (
          <div style={{ marginTop: 'var(--space-4)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', fontSize: 'var(--text-xs)', fontWeight: '600', color: 'var(--color-text-muted)', paddingBottom: 'var(--space-2)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Test</th>
                  <th style={{ textAlign: 'right', fontSize: 'var(--text-xs)', fontWeight: '600', color: 'var(--color-text-muted)', paddingBottom: 'var(--space-2)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Result</th>
                  <th style={{ textAlign: 'right', fontSize: 'var(--text-xs)', fontWeight: '600', color: 'var(--color-text-muted)', paddingBottom: 'var(--space-2)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Reference</th>
                  <th style={{ textAlign: 'center', fontSize: 'var(--text-xs)', fontWeight: '600', color: 'var(--color-text-muted)', paddingBottom: 'var(--space-2)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {report.values.map((val, i) => {
                  const isFlagged = val.status !== 'normal';
                  const direction = getValueDirection(val, val.referenceRange);
                  return (
                    <tr key={i} style={{ borderLeft: isFlagged ? '2px solid var(--color-warning)' : '2px solid transparent', paddingLeft: '4px' }}>
                      <td style={{ padding: 'var(--space-2) 0', fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)' }}>{val.name}</td>
                      <td style={{ padding: 'var(--space-2) 0', fontSize: 'var(--text-sm)', fontFamily: 'var(--font-mono)', color: 'var(--color-text-primary)', textAlign: 'right' }}>
                        {val.value} <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{val.unit}</span>
                      </td>
                      <td style={{ padding: 'var(--space-2) 0', fontSize: 'var(--text-xs)', fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)', textAlign: 'right' }}>{val.referenceRange}</td>
                      <td style={{ padding: 'var(--space-2) 0', textAlign: 'center' }}>
                        {isFlagged ? (
                          <span style={{ fontSize: 'var(--text-xs)', fontWeight: '600', color: val.status === 'critical' ? '#9B2020' : '#A0620D', background: val.status === 'critical' ? '#FDECEC' : '#FEF3E2', padding: '2px 6px', borderRadius: 'var(--radius-pill)' }}>
                            {direction || (val.status === 'critical' ? 'Critical' : 'Flagged')}
                          </span>
                        ) : (
                          <span style={{ fontSize: 'var(--text-xs)', fontWeight: '600', color: '#0D7A55', background: '#E6F7F1', padding: '2px 6px', borderRadius: 'var(--radius-pill)' }}>
                            Normal
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {interpretation && (
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-3)', padding: 'var(--space-3)', background: 'var(--color-primary-dim)', borderRadius: 'var(--radius-sm)', fontStyle: 'italic' }}>
                {interpretation}
              </p>
            )}
          </div>
        )}
      </RecordCard>
    );
  };

  return <TimelineSection groups={grouped} renderCard={renderCard} emptyMessage="No lab reports yet." />;
};

const TabButton = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    style={{
      padding: '8px 16px',
      borderRadius: 'var(--radius-pill)',
      border: 'none',
      fontSize: 'var(--text-sm)',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s',
      background: active ? 'var(--color-primary)' : 'transparent',
      color: active ? '#fff' : 'var(--color-text-secondary)'
    }}
  >
    {label}
  </button>
);

const RecordsScreen = () => {
  const [activeTab, setActiveTab] = useState('visits');

  const allRecords = [...pastVisits, ...prescriptions, ...labReports];
  const yearSummary = activeTab === 'visits'
    ? getYearRange(pastVisits)
    : activeTab === 'prescriptions'
    ? getYearRange(prescriptions, 'startDate')
    : getYearRange(labReports);

  return (
    <div>
      <div style={{
        background: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-border)',
        padding: 'var(--space-4) var(--space-5)',
        position: 'sticky',
        top: 0,
        zIndex: 10
      }}>
        <div style={{ display: 'flex', gap: 'var(--space-2)', justifyContent: 'center' }}>
          <TabButton label="Visits" active={activeTab === 'visits'} onClick={() => setActiveTab('visits')} />
          <TabButton label="Prescriptions" active={activeTab === 'prescriptions'} onClick={() => setActiveTab('prescriptions')} />
          <TabButton label="Lab Reports" active={activeTab === 'labReports'} onClick={() => setActiveTab('labReports')} />
        </div>
      </div>

      <div style={{ padding: 'var(--space-5) var(--space-4)' }}>
        {yearSummary && (
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginBottom: 'var(--space-4)', textAlign: 'center' }}>
            Showing {yearSummary}
          </p>
        )}

        {activeTab === 'visits' && <VisitsTab />}
        {activeTab === 'prescriptions' && <PrescriptionsTab />}
        {activeTab === 'labReports' && <LabReportsTab />}
      </div>
    </div>
  );
};

export default RecordsScreen;
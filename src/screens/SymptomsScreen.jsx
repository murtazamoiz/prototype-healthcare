import { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  symptomTypes,
  bodyRegions,
  associatedSymptomOptions,
  durationUnits
} from '../data/mockData';
import CareCompanion from '../components/CareCompanion';

const initialFormState = {
  description: '',
  symptomType: '',
  bodyLocation: '',
  durationValue: '',
  durationUnit: 'Days',
  severity: null,
  onset: '',
  associatedSymptoms: [],
  triggers: '',
  medicationTaken: false,
  medicationsText: ''
};

const Chip = ({ label, selected, onClick, disabled }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    style={{
      padding: '8px 16px',
      borderRadius: 'var(--radius-pill)',
      border: `1.5px solid ${selected ? 'var(--color-primary)' : 'var(--color-border)'}`,
      background: selected ? 'var(--color-primary-dim)' : 'var(--color-surface)',
      color: selected ? 'var(--color-primary)' : 'var(--color-text-secondary)',
      fontSize: 'var(--text-sm)',
      fontWeight: selected ? '600' : '500',
      cursor: disabled ? 'default' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      transition: 'all 0.15s ease',
      minHeight: '44px'
    }}
  >
    {label}
  </button>
);

const SeverityScale = ({ value, onChange }) => {
  const labels = ['', 'Barely noticeable', '', '', '', '', '', '', '', '', 'Unbearable'];

  return (
    <div>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: 'var(--space-2)'
      }}>
        <span style={{
          fontSize: 'var(--text-xs)',
          color: 'var(--color-text-muted)'
        }}>
          Barely noticeable
        </span>
        <span style={{
          fontSize: 'var(--text-xs)',
          color: 'var(--color-text-muted)'
        }}>
          Unbearable
        </span>
      </div>
      <div style={{
        display: 'flex',
        gap: '4px'
      }}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => onChange(num)}
            style={{
              flex: 1,
              height: '44px',
              borderRadius: 'var(--radius-sm)',
              border: `1.5px solid ${value === num ? 'var(--color-primary)' : 'var(--color-border)'}`,
              background: value === num ? 'var(--color-primary)' : 'var(--color-surface)',
              color: value === num ? '#fff' : 'var(--color-text-secondary)',
              fontSize: 'var(--text-sm)',
              fontWeight: value === num ? '600' : '500',
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );
};

const SectionHeader = ({ children }) => (
  <p style={{
    fontSize: 'var(--text-sm)',
    fontWeight: '700',
    color: 'var(--color-text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    marginBottom: 'var(--space-3)'
  }}>
    {children}
  </p>
);

const FormField = ({ label, required, children }) => (
  <div style={{ marginBottom: 'var(--space-5)' }}>
    <label style={{
      display: 'block',
      fontSize: 'var(--text-sm)',
      fontWeight: '500',
      color: 'var(--color-text-secondary)',
      marginBottom: 'var(--space-2)'
    }}>
      {label}
      {required && <span style={{ color: 'var(--color-danger)', marginLeft: '4px' }}>*</span>}
    </label>
    {children}
  </div>
);

const TextArea = ({ value, onChange, placeholder }) => (
  <textarea
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    rows={4}
    style={{
      width: '100%',
      padding: '12px 16px',
      border: '1.5px solid var(--color-border)',
      borderRadius: 'var(--radius-sm)',
      fontSize: 'var(--text-base)',
      fontFamily: 'var(--font-body)',
      lineHeight: '1.5',
      resize: 'none',
      outline: 'none',
      transition: 'border-color 0.2s'
    }}
    onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
    onBlur={(e) => e.target.style.borderColor = 'var(--color-border)'}
  />
);

const TextInput = ({ value, onChange, placeholder }) => (
  <input
    type="text"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    style={{
      width: '100%',
      height: '52px',
      padding: '0 16px',
      border: '1.5px solid var(--color-border)',
      borderRadius: 'var(--radius-sm)',
      fontSize: 'var(--text-base)',
      outline: 'none',
      transition: 'border-color 0.2s'
    }}
    onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
    onBlur={(e) => e.target.style.borderColor = 'var(--color-border)'}
  />
);

const SymptomsScreen = () => {
  const [formData, setFormData] = useState(initialFormState);
  const [submitted, setSubmitted] = useState(false);
  const { patient } = useApp();

  const isFormValid =
    formData.description.trim() &&
    formData.symptomType &&
    formData.bodyLocation &&
    formData.durationValue &&
    formData.severity &&
    formData.onset &&
    formData.associatedSymptoms.length > 0;

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAssociatedSymptomToggle = (symptom) => {
    if (symptom === 'None') {
      updateField('associatedSymptoms', formData.associatedSymptoms.includes('None') ? [] : ['None']);
    } else {
      const newSymptoms = formData.associatedSymptoms.filter(s => s !== 'None');
      if (formData.associatedSymptoms.includes(symptom)) {
        updateField('associatedSymptoms', newSymptoms.filter(s => s !== symptom));
      } else {
        updateField('associatedSymptoms', [...newSymptoms, symptom]);
      }
    }
  };

  const handleSubmit = () => {
    if (isFormValid) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div>
        <div style={{
          padding: 'var(--space-6)',
          borderBottom: '1px solid var(--color-border)'
        }}>
          <div style={{
            background: 'var(--color-primary-dim)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--space-5)'
          }}>
            <p style={{
              fontSize: 'var(--text-base)',
              color: 'var(--color-text-primary)',
              lineHeight: '1.6'
            }}>
              We've received your report, {patient.name.split(' ')[0]}. A member of your care team will review this. You don't need to call or follow up — we'll reach out if anything needs your attention.
            </p>
          </div>
        </div>
        <CareCompanion symptomData={formData} />
      </div>
    );
  }

  return (
    <div>
      <div style={{ padding: 'var(--space-6)' }}>
        <h2 style={{
          fontSize: 'var(--text-xl)',
          fontWeight: '600',
          color: 'var(--color-text-primary)',
          marginBottom: 'var(--space-2)',
          letterSpacing: '-0.01em'
        }}>
          How are you feeling?
        </h2>
        <p style={{
          fontSize: 'var(--text-base)',
          color: 'var(--color-text-secondary)',
          marginBottom: 'var(--space-6)'
        }}>
          Tell us about your symptoms so we can better understand what you're experiencing.
        </p>

        <FormField label="What are you experiencing?" required>
          <TextArea
            value={formData.description}
            onChange={(v) => updateField('description', v)}
            placeholder="I've been feeling a dull ache in my lower back that started about three days ago. It seems to get worse when I sit for long periods..."
          />
        </FormField>

        <FormField label="Symptom Type" required>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
            {symptomTypes.map((type) => (
              <Chip
                key={type}
                label={type}
                selected={formData.symptomType === type}
                onClick={() => updateField('symptomType', type)}
              />
            ))}
          </div>
        </FormField>

        <FormField label="Body Location" required>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
            {bodyRegions.map((region) => (
              <Chip
                key={region}
                label={region}
                selected={formData.bodyLocation === region}
                onClick={() => updateField('bodyLocation', region)}
              />
            ))}
          </div>
          <TextInput
            value={formData.bodyLocation}
            onChange={(v) => updateField('bodyLocation', v)}
            placeholder="Or describe the location more specifically..."
          />
        </FormField>

        <FormField label="Duration" required>
          <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>
            <input
              type="number"
              min="1"
              value={formData.durationValue}
              onChange={(e) => updateField('durationValue', e.target.value)}
              placeholder="e.g. 3"
              style={{
                flex: '1',
                height: '52px',
                padding: '0 16px',
                border: '1.5px solid var(--color-border)',
                borderRadius: 'var(--radius-sm)',
                fontSize: 'var(--text-base)',
                outline: 'none',
                transition: 'border-color 0.2s'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--color-border)'}
            />
            <select
              value={formData.durationUnit}
              onChange={(e) => updateField('durationUnit', e.target.value)}
              style={{
                flex: '1',
                height: '52px',
                padding: '0 12px',
                border: '1.5px solid var(--color-border)',
                borderRadius: 'var(--radius-sm)',
                fontSize: 'var(--text-base)',
                fontFamily: 'var(--font-body)',
                color: 'var(--color-text-primary)',
                background: 'var(--color-surface)',
                outline: 'none',
                appearance: 'none',
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239CA3AF' stroke-width='1.5'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 12px center',
                paddingRight: '36px',
                cursor: 'pointer'
              }}
            >
              {durationUnits.map((unit) => (
                <option key={unit} value={unit}>{unit}</option>
              ))}
            </select>
          </div>
        </FormField>

        <FormField label="Severity" required>
          <SeverityScale
            value={formData.severity}
            onChange={(v) => updateField('severity', v)}
          />
        </FormField>

        <FormField label="Onset Pattern" required>
          <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
            <Chip
              label="Sudden"
              selected={formData.onset === 'Sudden'}
              onClick={() => updateField('onset', 'Sudden')}
            />
            <Chip
              label="Gradual"
              selected={formData.onset === 'Gradual'}
              onClick={() => updateField('onset', 'Gradual')}
            />
          </div>
        </FormField>

        <FormField label="Associated Symptoms" required>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
            {['None', ...associatedSymptomOptions].map((symptom) => (
              <Chip
                key={symptom}
                label={symptom}
                selected={formData.associatedSymptoms.includes(symptom)}
                onClick={() => handleAssociatedSymptomToggle(symptom)}
              />
            ))}
          </div>
        </FormField>

        <FormField label="Triggers / Relieving Factors">
          <TextArea
            value={formData.triggers}
            onChange={(v) => updateField('triggers', v)}
            placeholder="Does anything make it better or worse? For example, rest helps, but standing for long periods makes it worse..."
          />
        </FormField>

        <FormField label="Have you taken any medications for this?">
          <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
            <Chip
              label="Yes"
              selected={formData.medicationTaken}
              onClick={() => updateField('medicationTaken', true)}
            />
            <Chip
              label="No"
              selected={!formData.medicationTaken && formData.medicationTaken !== ''}
              onClick={() => updateField('medicationTaken', false)}
            />
          </div>
          {formData.medicationTaken && (
            <div style={{ marginTop: 'var(--space-3)' }}>
              <TextArea
                value={formData.medicationsText}
                onChange={(v) => updateField('medicationsText', v)}
                placeholder="What did you take and how much? For example, I took two tablets of ibuprofen 400mg..."
              />
            </div>
          )}
        </FormField>

        <div style={{ marginTop: 'var(--space-8)' }}>
          <button
            onClick={handleSubmit}
            disabled={!isFormValid}
            style={{
              width: '100%',
              height: '52px',
              borderRadius: 'var(--radius-pill)',
              background: isFormValid ? 'var(--color-primary)' : 'var(--color-border)',
              color: isFormValid ? '#fff' : 'var(--color-text-muted)',
              fontSize: 'var(--text-base)',
              fontWeight: '600',
              border: 'none',
              cursor: isFormValid ? 'pointer' : 'default',
              transition: 'all 0.2s ease'
            }}
          >
            Submit Report
          </button>
          {!isFormValid && (
            <p style={{
              textAlign: 'center',
              marginTop: 'var(--space-3)',
              fontSize: 'var(--text-sm)',
              color: 'var(--color-text-muted)'
            }}>
              Please fill in all required fields to continue
            </p>
          )}
        </div>

        <div style={{
          marginTop: 'var(--space-6)',
          padding: 'var(--space-4)',
          background: 'var(--color-surface)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--color-border)'
        }}>
          <p style={{
            fontSize: 'var(--text-xs)',
            color: 'var(--color-text-muted)',
            textAlign: 'center'
          }}>
            Your information is encrypted and only visible to you and your care team.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SymptomsScreen;
export const patient = {
  name: "Meera Nair",
  age: 42,
  dob: "14 March 1983",
  patientId: "MRN-20419-KCH",
  conditions: [
    "Type 2 Diabetes (diagnosed 2019)",
    "Hypertension (diagnosed 2021)",
    "Mild Hypothyroidism (diagnosed 2022)"
  ],
  bloodType: "B+",
  allergies: ["Penicillin", "Sulfa drugs"]
};

export const doctors = [
  {
    id: "dr-1",
    name: "Dr. Arjun Mehta",
    specialty: "Endocrinology",
    qualification: "MBBS MD",
    experience: 14,
    hospital: "Kochi Medical Centre",
    rating: 4.8,
    reviewCount: 127
  },
  {
    id: "dr-2",
    name: "Dr. Priya Subramaniam",
    specialty: "Cardiology",
    qualification: "MBBS DM",
    experience: 11,
    hospital: "Kochi Medical Centre",
    rating: 4.9,
    reviewCount: 94
  },
  {
    id: "dr-3",
    name: "Dr. Kiran Rao",
    specialty: "General Medicine",
    qualification: "MBBS MD",
    experience: 9,
    hospital: "Kochi Medical Centre",
    rating: 4.7,
    reviewCount: 156
  },
  {
    id: "dr-4",
    name: "Dr. Neha Sharma",
    specialty: "Pathology/Lab",
    qualification: "MBBS MD",
    experience: 8,
    hospital: "Kochi Medical Centre",
    rating: 4.6,
    reviewCount: 73
  },
  {
    id: "dr-5",
    name: "Dr. Rohit Pillai",
    specialty: "Radiology",
    qualification: "MBBS DNB",
    experience: 12,
    hospital: "Kochi Medical Centre",
    rating: 4.8,
    reviewCount: 89
  }
];

export const specialties = [
  { id: "endo", name: "Endocrinology", icon: "Activity" },
  { id: "cardio", name: "Cardiology", icon: "Heart" },
  { id: "general", name: "General Medicine", icon: "Stethoscope" },
  { id: "pathology", name: "Pathology/Lab", icon: "TestTube" },
  { id: "radiology", name: "Radiology", icon: "Scan" }
];

export const pastVisits = [
  {
    id: "visit-1",
    date: "2026-04-12",
    doctor: doctors[0],
    reason: "Routine diabetes review",
    outcome: "HbA1c slightly elevated at 7.2%. Adjusted Metformin dosage to 750mg twice daily.",
    followUp: "3 months"
  },
  {
    id: "visit-2",
    date: "2026-02-28",
    doctor: doctors[1],
    reason: "Annual cardiac check-up",
    outcome: "EKG normal. Blood pressure well-controlled at 128/82 mmHg. Continue current medications.",
    followUp: "12 months"
  },
  {
    id: "visit-3",
    date: "2025-11-15",
    doctor: doctors[0],
    reason: "Thyroid level monitoring",
    outcome: "TSH at 3.2 mIU/L — within acceptable range. Continue Levothyroxine 50mcg.",
    followUp: "6 months"
  },
  {
    id: "visit-4",
    date: "2025-08-20",
    doctor: doctors[2],
    reason: "Persistent fatigue and headache",
    outcome: "Vitamin D deficiency identified. Started on weekly Vitamin D3 supplements.",
    followUp: "2 months"
  },
  {
    id: "visit-5",
    date: "2025-05-10",
    doctor: doctors[1],
    reason: "Palpitations and dizziness",
    outcome: "Holter monitor results normal. Likely stress-related. Advised stress management techniques.",
    followUp: "As needed"
  },
  {
    id: "visit-6",
    date: "2024-09-03",
    doctor: doctors[3],
    reason: "Annual health screening",
    outcome: "Routine screening completed. All values within normal ranges. Continue current management.",
    followUp: "12 months"
  }
];

export const prescriptions = [
  {
    id: "rx-1",
    drugName: "Metformin",
    dosage: "500mg",
    frequency: "Twice daily with meals",
    prescribingDoctor: doctors[0],
    startDate: "2019-06-15",
    status: "active"
  },
  {
    id: "rx-2",
    drugName: "Amlodipine",
    dosage: "5mg",
    frequency: "Once daily morning",
    prescribingDoctor: doctors[2],
    startDate: "2021-03-10",
    status: "active"
  },
  {
    id: "rx-3",
    drugName: "Levothyroxine",
    dosage: "50mcg",
    frequency: "Once daily on empty stomach",
    prescribingDoctor: doctors[0],
    startDate: "2022-01-20",
    status: "active"
  },
  {
    id: "rx-4",
    drugName: "Atorvastatin",
    dosage: "10mg",
    frequency: "Once daily at bedtime",
    prescribingDoctor: doctors[1],
    startDate: "2024-01-05",
    status: "active"
  },
  {
    id: "rx-5",
    drugName: "Vitamin D3",
    dosage: "60,000 IU",
    frequency: "Once weekly",
    prescribingDoctor: doctors[2],
    startDate: "2025-08-25",
    status: "active"
  }
];

export const labReports = [
  {
    id: "lab-1",
    date: "2026-04-10",
    doctor: doctors[3],
    type: "Comprehensive Metabolic Panel",
    values: [
      { name: "HbA1c", value: "7.2", unit: "%", referenceRange: "4.0-5.6%", status: "flagged" },
      { name: "Fasting Blood Glucose", value: "142", unit: "mg/dL", referenceRange: "70-100 mg/dL", status: "flagged" },
      { name: "TSH", value: "3.2", unit: "mIU/L", referenceRange: "0.4-4.0 mIU/L", status: "normal" },
      { name: "Creatinine", value: "0.9", unit: "mg/dL", referenceRange: "0.6-1.2 mg/dL", status: "normal" },
      { name: "eGFR", value: "92", unit: "mL/min", referenceRange: ">90 mL/min", status: "normal" }
    ]
  },
  {
    id: "lab-2",
    date: "2026-02-25",
    doctor: doctors[1],
    type: "Lipid Profile",
    values: [
      { name: "LDL Cholesterol", value: "138", unit: "mg/dL", referenceRange: "<100 mg/dL", status: "flagged" },
      { name: "HDL Cholesterol", value: "52", unit: "mg/dL", referenceRange: ">40 mg/dL", status: "normal" },
      { name: "Total Cholesterol", value: "218", unit: "mg/dL", referenceRange: "<200 mg/dL", status: "flagged" },
      { name: "Triglycerides", value: "142", unit: "mg/dL", referenceRange: "<150 mg/dL", status: "normal" }
    ]
  },
  {
    id: "lab-3",
    date: "2025-11-12",
    doctor: doctors[0],
    type: "Thyroid Function Test",
    values: [
      { name: "TSH", value: "3.1", unit: "mIU/L", referenceRange: "0.4-4.0 mIU/L", status: "normal" },
      { name: "Free T4", value: "1.1", unit: "ng/dL", referenceRange: "0.8-1.8 ng/dL", status: "normal" },
      { name: "Free T3", value: "3.2", unit: "pg/mL", referenceRange: "2.3-4.2 pg/mL", status: "normal" }
    ]
  },
  {
    id: "lab-4",
    date: "2024-09-01",
    doctor: doctors[3],
    type: "Complete Blood Count",
    values: [
      { name: "Hemoglobin", value: "13.2", unit: "g/dL", referenceRange: "12.0-16.0 g/dL", status: "normal" },
      { name: "White Blood Cells", value: "7.5", unit: "10^3/uL", referenceRange: "4.0-11.0 10^3/uL", status: "normal" },
      { name: "Platelets", value: "245", unit: "10^3/uL", referenceRange: "150-400 10^3/uL", status: "normal" },
      { name: "Vitamin D, 25-OH", value: "18", unit: "ng/mL", referenceRange: "30-100 ng/mL", status: "critical" }
    ]
  }
];

const today = new Date();
const addDays = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

const formatDate = (date) => {
  return date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
};

const heroAppointmentDate = addDays(today, 3);
const alsoUpcomingDate1 = addDays(today, 14);
const alsoUpcomingDate2 = addDays(today, 30);

export const upcomingAppointments = [
  {
    id: "apt-1",
    date: heroAppointmentDate,
    dateFormatted: formatDate(heroAppointmentDate),
    time: "10:30 AM",
    doctor: doctors[0],
    specialty: "Endocrinology",
    location: "Clinic Block A, Room 204",
    reason: "Diabetes Follow-up",
    referenceNumber: "APT-2026-0415"
  },
  {
    id: "apt-2",
    date: alsoUpcomingDate1,
    dateFormatted: formatDate(alsoUpcomingDate1),
    time: "2:00 PM",
    doctor: doctors[1],
    specialty: "Cardiology",
    location: "Clinic Block B, Room 112",
    reason: "BP Review",
    referenceNumber: "APT-2026-0428"
  },
  {
    id: "apt-3",
    date: alsoUpcomingDate2,
    dateFormatted: formatDate(alsoUpcomingDate2),
    time: "11:00 AM",
    doctor: doctors[2],
    specialty: "General Medicine",
    location: "Clinic Block A, Room 108",
    reason: "Annual Physical",
    referenceNumber: "APT-2026-0512"
  }
];

const generateTimeSlots = (doctorId, startDay, count = 5) => {
  const slots = [];
  const times = ["9:00 AM", "10:30 AM", "12:00 PM", "2:00 PM", "3:30 PM", "5:00 PM"];
  for (let i = 0; i < count; i++) {
    const date = addDays(today, startDay + i * 2);
    const timeIndex = (parseInt(doctorId.split('-')[1]) + i) % times.length;
    slots.push({
      id: `slot-${doctorId}-${i}`,
      date: formatDate(date),
      dateValue: date.toISOString().split('T')[0],
      time: times[timeIndex],
      available: true
    });
  }
  return slots;
};

export const doctorAvailability = {
  "dr-1": generateTimeSlots("dr-1", 2, 6),
  "dr-2": generateTimeSlots("dr-2", 3, 5),
  "dr-3": generateTimeSlots("dr-3", 1, 6),
  "dr-4": generateTimeSlots("dr-4", 4, 5),
  "dr-5": generateTimeSlots("dr-5", 5, 5)
};

export const symptomTypes = [
  "Pain",
  "Fatigue",
  "Breathing",
  "Digestive",
  "Skin",
  "Neurological",
  "Other"
];

export const bodyRegions = [
  "Chest",
  "Abdomen",
  "Head",
  "Limbs",
  "Back",
  "General"
];

export const associatedSymptomOptions = [
  "Fever",
  "Nausea",
  "Vomiting",
  "Dizziness",
  "Shortness of breath",
  "Fatigue"
];

export const durationUnits = ["Hours", "Days", "Weeks"];
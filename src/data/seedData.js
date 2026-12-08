export function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getOffsetDateISO(daysOffset) {
  const dt = new Date();
  dt.setDate(dt.getDate() + daysOffset);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createSeedData() {
  const today = getTodayISO();
  const tomorrow = getOffsetDateISO(1);
  const yesterday = getOffsetDateISO(-1);

  const doctors = [
    {
      id: 'doc-1',
      name: 'Dr. Priya Nair',
      department: 'Internal Medicine',
      role: 'Senior Consultant',
      room: 'OPD 102',
      ext: '2104',
      shift: '08:00 - 16:00',
      status: 'On Duty',
    },
    {
      id: 'doc-2',
      name: 'Dr. Rajesh Kulkarni',
      department: 'Cardiology',
      role: 'Attending Cardiologist',
      room: 'Cardio 204',
      ext: '2210',
      shift: '09:00 - 17:00',
      status: 'On Duty',
    },
    {
      id: 'doc-3',
      name: 'Dr. Hannah Brooks',
      department: 'Orthopedics',
      role: 'Orthopedic Surgeon',
      room: 'Surg 301',
      ext: '2315',
      shift: '08:00 - 16:00',
      status: 'On Call',
    },
    {
      id: 'doc-4',
      name: 'Dr. David Chen',
      department: 'Pediatrics',
      role: 'Pediatrician',
      room: 'Peds 108',
      ext: '2118',
      shift: '08:30 - 16:30',
      status: 'On Duty',
    },
    {
      id: 'doc-5',
      name: 'Dr. Meera Deshmukh',
      department: 'Obstetrics',
      role: 'OB/GYN Consultant',
      room: 'Mat 212',
      ext: '2240',
      shift: '14:00 - 22:00',
      status: 'On Call',
    },
    {
      id: 'doc-6',
      name: 'Dr. Samuel Okafor',
      department: 'Critical Care',
      role: 'ICU Intensivist',
      room: 'ICU Desk',
      ext: '2401',
      shift: '20:00 - 08:00',
      status: 'Off Duty',
    },
  ];

  const patients = [
    {
      id: 'pat-1',
      mrn: 'MRN-40812',
      name: 'Ramesh Verma',
      age: 64,
      sex: 'M',
      bloodType: 'O+',
      phone: '555-0142',
      emergencyContact: 'Sunita Verma (555-0198)',
      doctorId: 'doc-2',
      status: 'Admitted',
      diagnosis: 'Atrial fibrillation monitoring',
      lastVisit: today,
      vitals: { bp: '138/84', hr: '88 bpm', temp: '36.9 °C' },
      notes: [
        { date: today, author: 'Dr. Rajesh Kulkarni', text: 'Telemetry stable overnight. Continue beta-blocker and repeat ECG at 16:00.' },
      ],
    },
    {
      id: 'pat-2',
      mrn: 'MRN-40819',
      name: 'Claire Gallagher',
      age: 33,
      sex: 'F',
      bloodType: 'A+',
      phone: '555-0167',
      emergencyContact: 'Mark Gallagher (555-0168)',
      doctorId: 'doc-5',
      status: 'Admitted',
      diagnosis: 'Post-partum observation (Day 1)',
      lastVisit: today,
      vitals: { bp: '116/74', hr: '76 bpm', temp: '36.7 °C' },
      notes: [
        { date: today, author: 'Dr. Meera Deshmukh', text: 'Recovering well. Ambulating without discomfort; cleared for regular diet.' },
      ],
    },
    {
      id: 'pat-3',
      mrn: 'MRN-40825',
      name: 'Arjun Patel',
      age: 8,
      sex: 'M',
      bloodType: 'B+',
      phone: '555-0123',
      emergencyContact: 'Neha Patel (555-0124)',
      doctorId: 'doc-4',
      status: 'Admitted',
      diagnosis: 'Acute bronchitis, mild dehydration',
      lastVisit: today,
      vitals: { bp: '98/64', hr: '102 bpm', temp: '37.8 °C' },
      notes: [
        { date: today, author: 'Dr. David Chen', text: 'Oral intake improved since morning. Nebulizer every 6 hours.' },
      ],
    },
    {
      id: 'pat-4',
      mrn: 'MRN-40791',
      name: 'Martha Kowalski',
      age: 57,
      sex: 'F',
      bloodType: 'AB+',
      phone: '555-0181',
      emergencyContact: 'Peter Kowalski (555-0182)',
      doctorId: 'doc-3',
      status: 'Admitted',
      diagnosis: 'Right knee arthroscopy recovery',
      lastVisit: yesterday,
      vitals: { bp: '126/78', hr: '72 bpm', temp: '36.6 °C' },
      notes: [
        { date: yesterday, author: 'Dr. Hannah Brooks', text: 'Dressing clean and dry. Physiotherapy evaluation scheduled this afternoon.' },
      ],
    },
    {
      id: 'pat-5',
      mrn: 'MRN-40831',
      name: 'Vikram Joshi',
      age: 45,
      sex: 'M',
      bloodType: 'O-',
      phone: '555-0155',
      emergencyContact: 'Anita Joshi (555-0156)',
      doctorId: 'doc-1',
      status: 'Outpatient',
      diagnosis: 'Type 2 diabetes follow-up',
      lastVisit: today,
      vitals: { bp: '130/82', hr: '74 bpm', temp: '36.6 °C' },
      notes: [
        { date: today, author: 'Dr. Priya Nair', text: 'Fasting glucose 118 mg/dL. HbA1c panel ordered.' },
      ],
    },
    {
      id: 'pat-6',
      mrn: 'MRN-40834',
      name: 'Nadia Al-Mansoor',
      age: 29,
      sex: 'F',
      bloodType: 'A-',
      phone: '555-0174',
      emergencyContact: 'Tariq Al-Mansoor (555-0175)',
      doctorId: 'doc-1',
      status: 'Outpatient',
      diagnosis: 'Persistent migraine',
      lastVisit: today,
      vitals: { bp: '112/70', hr: '68 bpm', temp: '36.5 °C' },
      notes: [],
    },
    {
      id: 'pat-7',
      mrn: 'MRN-40765',
      name: 'George Henderson',
      age: 71,
      sex: 'M',
      bloodType: 'A+',
      phone: '555-0119',
      emergencyContact: 'Linda Henderson (555-0120)',
      doctorId: 'doc-2',
      status: 'Discharged',
      diagnosis: 'Hypertensive episode (resolved)',
      lastVisit: yesterday,
      vitals: { bp: '128/78', hr: '70 bpm', temp: '36.5 °C' },
      notes: [
        { date: yesterday, author: 'Dr. Rajesh Kulkarni', text: 'Discharged home with adjusted lisinopril dosage. Follow-up in 10 days.' },
      ],
    },
    {
      id: 'pat-8',
      mrn: 'MRN-40840',
      name: 'Kavita Rao',
      age: 41,
      sex: 'F',
      bloodType: 'B-',
      phone: '555-0190',
      emergencyContact: 'Suresh Rao (555-0191)',
      doctorId: 'doc-3',
      status: 'Outpatient',
      diagnosis: 'Left rotator cuff strain',
      lastVisit: today,
      vitals: { bp: '118/76', hr: '72 bpm', temp: '36.6 °C' },
      notes: [],
    },
  ];

  const appointments = [
    {
      id: 'apt-1',
      patientId: 'pat-5',
      doctorId: 'doc-1',
      date: today,
      time: '09:30',
      reason: 'Diabetes & lab review',
      status: 'Completed',
    },
    {
      id: 'apt-2',
      patientId: 'pat-6',
      doctorId: 'doc-1',
      date: today,
      time: '10:45',
      reason: 'Migraine consultation',
      status: 'In Consultation',
    },
    {
      id: 'apt-3',
      patientId: 'pat-8',
      doctorId: 'doc-3',
      date: today,
      time: '11:15',
      reason: 'Shoulder mobility check',
      status: 'Checked In',
    },
    {
      id: 'apt-4',
      patientId: 'pat-7',
      doctorId: 'doc-2',
      date: today,
      time: '14:00',
      reason: 'Post-discharge BP check',
      status: 'Scheduled',
    },
    {
      id: 'apt-5',
      patientId: 'pat-5',
      doctorId: 'doc-2',
      date: tomorrow,
      time: '10:00',
      reason: 'Routine ECG',
      status: 'Scheduled',
    },
  ];

  const beds = [
    { id: 'bed-1', code: 'GW-101', ward: 'General Ward', status: 'Occupied', patientId: 'pat-4', admittedAt: yesterday },
    { id: 'bed-2', code: 'GW-102', ward: 'General Ward', status: 'Available', patientId: null, admittedAt: null },
    { id: 'bed-3', code: 'GW-103', ward: 'General Ward', status: 'Available', patientId: null, admittedAt: null },
    { id: 'bed-4', code: 'GW-104', ward: 'General Ward', status: 'Cleaning', patientId: null, admittedAt: null },
    { id: 'bed-5', code: 'ICU-201', ward: 'ICU', status: 'Occupied', patientId: 'pat-1', admittedAt: today },
    { id: 'bed-6', code: 'ICU-202', ward: 'ICU', status: 'Available', patientId: null, admittedAt: null },
    { id: 'bed-7', code: 'ICU-203', ward: 'ICU', status: 'Available', patientId: null, admittedAt: null },
    { id: 'bed-8', code: 'MAT-301', ward: 'Maternity', status: 'Occupied', patientId: 'pat-2', admittedAt: today },
    { id: 'bed-9', code: 'MAT-302', ward: 'Maternity', status: 'Available', patientId: null, admittedAt: null },
    { id: 'bed-10', code: 'MAT-303', ward: 'Maternity', status: 'Available', patientId: null, admittedAt: null },
    { id: 'bed-11', code: 'PED-401', ward: 'Pediatrics', status: 'Occupied', patientId: 'pat-3', admittedAt: today },
    { id: 'bed-12', code: 'PED-402', ward: 'Pediatrics', status: 'Available', patientId: null, admittedAt: null },
  ];

  return { patients, appointments, beds, doctors };
}

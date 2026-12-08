import { useEffect, useState } from 'react';
import {
  BedDouble,
  CalendarClock,
  ClipboardList,
  Hospital,
  Menu,
  RotateCcw,
  Stethoscope,
  Users,
  X,
} from 'lucide-react';
import { createSeedData, getTodayISO } from './data/seedData';
import { FrontDeskView } from './components/FrontDeskView';
import { PatientsView } from './components/PatientsView';
import { AppointmentsView } from './components/AppointmentsView';
import { WardsView } from './components/WardsView';
import { StaffView } from './components/StaffView';
import { NewAppointmentModal, NewPatientModal } from './components/Modals';

const STORAGE_KEY = 'stjude_hms_v1';

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.patients && parsed.appointments && parsed.beds && parsed.doctors) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage read errors and fall back to seed data
  }
  return createSeedData();
}

export default function App() {
  const [data, setData] = useState(loadInitialState);
  const [activeTab, setActiveTab] = useState('desk');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [selectedPatientId, setSelectedPatientId] = useState(null);
  const [showNewPatient, setShowNewPatient] = useState(false);
  const [showNewAppointment, setShowNewAppointment] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota errors
    }
  }, [data]);

  const today = getTodayISO();
  const todayPendingCount = data.appointments.filter(
    (a) => a.date === today && a.status !== 'Completed' && a.status !== 'Cancelled'
  ).length;
  const availableBedsCount = data.beds.filter((b) => b.status === 'Available').length;

  const navItems = [
    { id: 'desk', label: 'Front Desk', icon: ClipboardList },
    { id: 'patients', label: 'Patients', icon: Users, count: data.patients.length },
    { id: 'appointments', label: 'Appointments', icon: CalendarClock, count: todayPendingCount },
    { id: 'wards', label: 'Beds & Wards', icon: BedDouble, count: availableBedsCount },
    { id: 'staff', label: 'Doctors & Staff', icon: Stethoscope, count: data.doctors.length },
  ];

  const handleNavigate = (tabId) => {
    setActiveTab(tabId);
    setMobileNavOpen(false);
  };

  const handleSelectPatient = (patientId) => {
    setSelectedPatientId(patientId);
    if (patientId && activeTab !== 'patients') {
      setActiveTab('patients');
    }
  };

  const handleAddPatient = (newPatient) => {
    const nextNum = 40841 + data.patients.length;
    const created = {
      ...newPatient,
      id: `pat-${Date.now()}`,
      mrn: `MRN-${nextNum}`,
      lastVisit: today,
      notes: [],
    };
    setData((prev) => ({
      ...prev,
      patients: [created, ...prev.patients],
    }));
    setShowNewPatient(false);
  };

  const handleUpdatePatientStatus = (patientId, nextStatus) => {
    setData((prev) => ({
      ...prev,
      patients: prev.patients.map((p) =>
        p.id === patientId ? { ...p, status: nextStatus, lastVisit: today } : p
      ),
      beds:
        nextStatus === 'Discharged'
          ? prev.beds.map((b) =>
              b.patientId === patientId
                ? { ...b, status: 'Cleaning', patientId: null, admittedAt: null }
                : b
            )
          : prev.beds,
    }));
  };

  const handleUpdateVitals = (patientId, vitals) => {
    setData((prev) => ({
      ...prev,
      patients: prev.patients.map((p) => (p.id === patientId ? { ...p, vitals } : p)),
    }));
  };

  const handleAddNote = (patientId, text, author) => {
    setData((prev) => ({
      ...prev,
      patients: prev.patients.map((p) =>
        p.id === patientId
          ? {
              ...p,
              notes: [{ date: today, author, text }, ...p.notes],
            }
          : p
      ),
    }));
  };

  const handleBookAppointment = (apt) => {
    const created = {
      ...apt,
      id: `apt-${Date.now()}`,
      status: 'Scheduled',
    };
    setData((prev) => ({
      ...prev,
      appointments: [...prev.appointments, created],
    }));
    setShowNewAppointment(false);
  };

  const handleUpdateAppointmentStatus = (aptId, nextStatus) => {
    setData((prev) => ({
      ...prev,
      appointments: prev.appointments.map((a) =>
        a.id === aptId ? { ...a, status: nextStatus } : a
      ),
    }));
  };

  const handleAssignBed = (bedId, patientId) => {
    setData((prev) => ({
      ...prev,
      beds: prev.beds.map((b) =>
        b.id === bedId ? { ...b, status: 'Occupied', patientId, admittedAt: today } : b
      ),
      patients: prev.patients.map((p) =>
        p.id === patientId ? { ...p, status: 'Admitted', lastVisit: today } : p
      ),
    }));
  };

  const handleDischargeBed = (bedId) => {
    const targetBed = data.beds.find((b) => b.id === bedId);
    setData((prev) => ({
      ...prev,
      beds: prev.beds.map((b) =>
        b.id === bedId ? { ...b, status: 'Cleaning', patientId: null, admittedAt: null } : b
      ),
      patients: targetBed?.patientId
        ? prev.patients.map((p) =>
            p.id === targetBed.patientId
              ? { ...p, status: 'Discharged', lastVisit: today }
              : p
          )
        : prev.patients,
    }));
  };

  const handleMarkBedReady = (bedId) => {
    setData((prev) => ({
      ...prev,
      beds: prev.beds.map((b) => (b.id === bedId ? { ...b, status: 'Available' } : b)),
    }));
  };

  const handleUpdateDoctorStatus = (doctorId, status) => {
    setData((prev) => ({
      ...prev,
      doctors: prev.doctors.map((d) => (d.id === doctorId ? { ...d, status } : d)),
    }));
  };

  const handleResetDemo = () => {
    if (!window.confirm('Reset all patients, appointments, and beds back to sample data?')) {
      return;
    }
    const fresh = createSeedData();
    setData(fresh);
    setSelectedPatientId(null);
  };

  return (
    <div className="app-shell">
      <header className="mobile-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="brand-mark">
            <Hospital size={16} />
          </div>
          <span className="brand-name">St. Jude Hospital</span>
        </div>
        <button
          type="button"
          className="icon-btn"
          onClick={() => setMobileNavOpen(!mobileNavOpen)}
          aria-label="Toggle navigation"
        >
          {mobileNavOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </header>

      {mobileNavOpen && (
        <div className="sidebar-backdrop" onClick={() => setMobileNavOpen(false)} />
      )}

      <aside className={`sidebar ${mobileNavOpen ? 'open' : ''}`}>
        <div className="sidebar-top">
          <div className="hospital-brand">
            <div className="brand-mark">
              <Hospital size={16} />
            </div>
            <div>
              <div className="brand-name">St. Jude Hospital</div>
              <div className="brand-sub">Reception &amp; Ward Desk</div>
            </div>
          </div>

          <nav className="nav-list">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => handleNavigate(item.id)}
                >
                  <span className="nav-item-left">
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </span>
                  {item.count !== undefined && <span className="nav-count">{item.count}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="sidebar-footer">
          <div className="shift-note">
            <strong>Day Shift Desk</strong>
            Main Wing · Ext. 2000
          </div>
          <button type="button" className="reset-btn" onClick={handleResetDemo}>
            <RotateCcw size={13} />
            Reset sample data
          </button>
        </div>
      </aside>

      <main className="main-area">
        {activeTab === 'desk' && (
          <FrontDeskView
            patients={data.patients}
            appointments={data.appointments}
            beds={data.beds}
            doctors={data.doctors}
            onOpenNewPatient={() => setShowNewPatient(true)}
            onOpenNewAppointment={() => setShowNewAppointment(true)}
            onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
            onSelectPatient={handleSelectPatient}
            onNavigate={handleNavigate}
          />
        )}

        {activeTab === 'patients' && (
          <PatientsView
            patients={data.patients}
            doctors={data.doctors}
            beds={data.beds}
            selectedPatientId={selectedPatientId}
            onSelectPatient={setSelectedPatientId}
            onOpenNewPatient={() => setShowNewPatient(true)}
            onUpdatePatientStatus={handleUpdatePatientStatus}
            onUpdateVitals={handleUpdateVitals}
            onAddNote={handleAddNote}
          />
        )}

        {activeTab === 'appointments' && (
          <AppointmentsView
            appointments={data.appointments}
            patients={data.patients}
            doctors={data.doctors}
            onOpenNewAppointment={() => setShowNewAppointment(true)}
            onUpdateStatus={handleUpdateAppointmentStatus}
          />
        )}

        {activeTab === 'wards' && (
          <WardsView
            beds={data.beds}
            patients={data.patients}
            onAssignBed={handleAssignBed}
            onDischargeBed={handleDischargeBed}
            onMarkBedReady={handleMarkBedReady}
          />
        )}

        {activeTab === 'staff' && (
          <StaffView
            doctors={data.doctors}
            onUpdateDoctorStatus={handleUpdateDoctorStatus}
          />
        )}
      </main>

      {showNewPatient && (
        <NewPatientModal
          doctors={data.doctors}
          onClose={() => setShowNewPatient(false)}
          onSave={handleAddPatient}
        />
      )}

      {showNewAppointment && (
        <NewAppointmentModal
          patients={data.patients}
          doctors={data.doctors}
          onClose={() => setShowNewAppointment(false)}
          onSave={handleBookAppointment}
        />
      )}
    </div>
  );
}

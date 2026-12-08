import { Plus } from 'lucide-react';
import { getTodayISO } from '../data/seedData';
import { StatusBadge } from './StatusBadge';

export function FrontDeskView({
  patients,
  appointments,
  beds,
  doctors,
  onOpenNewPatient,
  onOpenNewAppointment,
  onUpdateAppointmentStatus,
  onSelectPatient,
  onNavigate,
}) {
  const today = getTodayISO();
  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  const patientMap = Object.fromEntries(patients.map((p) => [p.id, p]));
  const doctorMap = Object.fromEntries(doctors.map((d) => [d.id, d]));

  const todayAppointments = appointments
    .filter((a) => a.date === today && a.status !== 'Cancelled')
    .sort((a, b) => a.time.localeCompare(b.time));

  const waitingCount = todayAppointments.filter((a) => a.status === 'Checked In').length;
  const occupiedBeds = beds.filter((b) => b.status === 'Occupied').length;
  const availableBeds = beds.filter((b) => b.status === 'Available').length;
  const onDutyDoctors = doctors.filter((d) => d.status === 'On Duty').length;

  const wardNames = [...new Set(beds.map((b) => b.ward))];
  const wardStats = wardNames.map((ward) => {
    const wardBeds = beds.filter((b) => b.ward === ward);
    const used = wardBeds.filter((b) => b.status === 'Occupied').length;
    return { ward, used, total: wardBeds.length };
  });

  const inpatients = patients.filter((p) => p.status === 'Admitted');

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Front Desk</h1>
          <p className="page-subtitle">{formattedDate} — Daily clinic & ward summary</p>
        </div>
        <div className="header-actions">
          <button type="button" className="btn" onClick={onOpenNewPatient}>
            <Plus size={15} /> Register Patient
          </button>
          <button type="button" className="btn btn-primary" onClick={onOpenNewAppointment}>
            <Plus size={15} /> Book Appointment
          </button>
        </div>
      </div>

      <div className="summary-strip">
        <div className="stat-box">
          <div className="stat-label">Today&apos;s Appointments</div>
          <div className="stat-value">{todayAppointments.length}</div>
          <div className="stat-detail">{waitingCount} checked in & waiting</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Admitted Inpatients</div>
          <div className="stat-value">{inpatients.length}</div>
          <div className="stat-detail">{patients.length} total records</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Bed Occupancy</div>
          <div className="stat-value">
            {occupiedBeds} / {beds.length}
          </div>
          <div className="stat-detail">{availableBeds} beds ready now</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Doctors On Duty</div>
          <div className="stat-value">{onDutyDoctors}</div>
          <div className="stat-detail">
            {doctors.filter((d) => d.status === 'On Call').length} on call
          </div>
        </div>
      </div>

      <div className="overview-grid">
        <div className="panel">
          <div className="panel-header">
            <h2 className="panel-title">Today&apos;s Clinic Queue</h2>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => onNavigate('appointments')}
            >
              View All
            </button>
          </div>
          <div className="table-wrap">
            {todayAppointments.length === 0 ? (
              <div className="empty-state">No appointments scheduled for today.</div>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Patient</th>
                    <th>Doctor</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {todayAppointments.map((apt) => {
                    const patient = patientMap[apt.patientId];
                    const doctor = doctorMap[apt.doctorId];
                    return (
                      <tr key={apt.id}>
                        <td className="mono">{apt.time}</td>
                        <td>
                          <div className="cell-primary">{patient?.name || 'Unknown'}</div>
                          <div className="cell-sub">{apt.reason}</div>
                        </td>
                        <td>
                          <div>{doctor?.name || 'Unassigned'}</div>
                          <div className="cell-sub">{doctor?.room}</div>
                        </td>
                        <td>
                          <StatusBadge status={apt.status} />
                        </td>
                        <td>
                          {apt.status === 'Scheduled' && (
                            <button
                              type="button"
                              className="btn btn-sm"
                              onClick={() => onUpdateAppointmentStatus(apt.id, 'Checked In')}
                            >
                              Check In
                            </button>
                          )}
                          {apt.status === 'Checked In' && (
                            <button
                              type="button"
                              className="btn btn-sm btn-primary"
                              onClick={() => onUpdateAppointmentStatus(apt.id, 'In Consultation')}
                            >
                              Start
                            </button>
                          )}
                          {apt.status === 'In Consultation' && (
                            <button
                              type="button"
                              className="btn btn-sm"
                              onClick={() => onUpdateAppointmentStatus(apt.id, 'Completed')}
                            >
                              Complete
                            </button>
                          )}
                          {apt.status === 'Completed' && (
                            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Done</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <div className="overview-side">
          <div className="panel">
            <div className="panel-header">
              <h2 className="panel-title">Ward Capacity</h2>
              <button type="button" className="btn btn-sm" onClick={() => onNavigate('wards')}>
                Manage Beds
              </button>
            </div>
            <div className="panel-body">
              <div className="ward-list">
                {wardStats.map((w) => {
                  const pct = Math.round((w.used / w.total) * 100);
                  return (
                    <div key={w.ward}>
                      <div className="ward-row-head">
                        <span>{w.ward}</span>
                        <span className="mono" style={{ color: 'var(--text-secondary)' }}>
                          {w.used}/{w.total} beds
                        </span>
                      </div>
                      <div className="ward-bar-track">
                        <div
                          className={`ward-bar-fill ${pct >= 85 ? 'full' : ''}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <h2 className="panel-title">Current Inpatients</h2>
              <button type="button" className="btn btn-sm" onClick={() => onNavigate('patients')}>
                Directory
              </button>
            </div>
            <div className="table-wrap">
              {inpatients.length === 0 ? (
                <div className="empty-state">No admitted patients right now.</div>
              ) : (
                <table>
                  <tbody>
                    {inpatients.slice(0, 5).map((p) => {
                      const bed = beds.find((b) => b.patientId === p.id);
                      return (
                        <tr
                          key={p.id}
                          className="clickable"
                          onClick={() => onSelectPatient(p.id)}
                        >
                          <td>
                            <div className="cell-primary">{p.name}</div>
                            <div className="cell-sub">{p.diagnosis}</div>
                          </td>
                          <td style={{ textAlign: 'right' }}>
                            <span className="mono" style={{ fontSize: 12.5 }}>
                              {bed ? bed.code : 'No bed'}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

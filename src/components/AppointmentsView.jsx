import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { getTodayISO } from '../data/seedData';
import { StatusBadge } from './StatusBadge';

export function AppointmentsView({
  appointments,
  patients,
  doctors,
  onOpenNewAppointment,
  onUpdateStatus,
}) {
  const [dateScope, setDateScope] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [query, setQuery] = useState('');

  const today = getTodayISO();
  const patientMap = Object.fromEntries(patients.map((p) => [p.id, p]));
  const doctorMap = Object.fromEntries(doctors.map((d) => [d.id, d]));

  const filtered = appointments
    .filter((a) => {
      if (dateScope === 'Today' && a.date !== today) return false;
      if (dateScope === 'Upcoming' && a.date < today) return false;
      if (statusFilter !== 'All' && a.status !== statusFilter) return false;
      const q = query.trim().toLowerCase();
      if (!q) return true;
      const pName = patientMap[a.patientId]?.name.toLowerCase() || '';
      const dName = doctorMap[a.doctorId]?.name.toLowerCase() || '';
      return (
        pName.includes(q) ||
        dName.includes(q) ||
        a.reason.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Appointments</h1>
          <p className="page-subtitle">Outpatient schedule, check-ins, and consultation flow</p>
        </div>
        <div className="header-actions">
          <button type="button" className="btn btn-primary" onClick={onOpenNewAppointment}>
            <Plus size={15} /> Book Appointment
          </button>
        </div>
      </div>

      <div className="panel">
        <div className="toolbar">
          <div className="search-box">
            <Search size={15} />
            <input
              type="text"
              className="search-input"
              placeholder="Search patient, doctor, or reason..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="filter-tabs">
            {['All', 'Today', 'Upcoming'].map((scope) => (
              <button
                key={scope}
                type="button"
                className={`filter-tab ${dateScope === scope ? 'active' : ''}`}
                onClick={() => setDateScope(scope)}
              >
                {scope}
              </button>
            ))}
          </div>
          <select
            className="form-control"
            style={{ width: 'auto', padding: '5px 10px', fontSize: 12.5 }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            {['All', 'Scheduled', 'Checked In', 'In Consultation', 'Completed', 'Cancelled'].map(
              (s) => (
                <option key={s} value={s}>
                  Status: {s}
                </option>
              )
            )}
          </select>
        </div>

        <div className="table-wrap">
          {filtered.length === 0 ? (
            <div className="empty-state">No appointments match the selected filters.</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Date &amp; Time</th>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((apt) => {
                  const patient = patientMap[apt.patientId];
                  const doctor = doctorMap[apt.doctorId];
                  return (
                    <tr key={apt.id}>
                      <td className="mono">
                        <div>{apt.date}</div>
                        <div className="cell-sub">{apt.time}</div>
                      </td>
                      <td>
                        <div className="cell-primary">{patient?.name || 'Unknown'}</div>
                        <div className="cell-sub mono">{patient?.mrn}</div>
                      </td>
                      <td>
                        <div>{doctor?.name || 'Unassigned'}</div>
                        <div className="cell-sub">{doctor?.department}</div>
                      </td>
                      <td>{apt.reason}</td>
                      <td>
                        <StatusBadge status={apt.status} />
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          {apt.status === 'Scheduled' && (
                            <button
                              type="button"
                              className="btn btn-sm"
                              onClick={() => onUpdateStatus(apt.id, 'Checked In')}
                            >
                              Check In
                            </button>
                          )}
                          {apt.status === 'Checked In' && (
                            <button
                              type="button"
                              className="btn btn-sm btn-primary"
                              onClick={() => onUpdateStatus(apt.id, 'In Consultation')}
                            >
                              Start
                            </button>
                          )}
                          {apt.status === 'In Consultation' && (
                            <button
                              type="button"
                              className="btn btn-sm"
                              onClick={() => onUpdateStatus(apt.id, 'Completed')}
                            >
                              Complete
                            </button>
                          )}
                          {(apt.status === 'Scheduled' || apt.status === 'Checked In') && (
                            <button
                              type="button"
                              className="btn btn-sm btn-danger-ghost"
                              onClick={() => onUpdateStatus(apt.id, 'Cancelled')}
                            >
                              Cancel
                            </button>
                          )}
                        </div>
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
  );
}

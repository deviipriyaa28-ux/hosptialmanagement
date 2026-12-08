import { useState } from 'react';
import { Plus, Search, X } from 'lucide-react';
import { StatusBadge } from './StatusBadge';

export function PatientsView({
  patients,
  doctors,
  beds,
  selectedPatientId,
  onSelectPatient,
  onOpenNewPatient,
  onUpdatePatientStatus,
  onUpdateVitals,
  onAddNote,
}) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const doctorMap = Object.fromEntries(doctors.map((d) => [d.id, d]));

  const filtered = patients.filter((p) => {
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.mrn.toLowerCase().includes(q) ||
      p.phone.toLowerCase().includes(q) ||
      p.diagnosis.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const selectedPatient = patients.find((p) => p.id === selectedPatientId) || null;
  const assignedBed = selectedPatient
    ? beds.find((b) => b.patientId === selectedPatient.id)
    : null;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Patients</h1>
          <p className="page-subtitle">Patient registry, clinical notes, and vital signs</p>
        </div>
        <div className="header-actions">
          <button type="button" className="btn btn-primary" onClick={onOpenNewPatient}>
            <Plus size={15} /> Register Patient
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
              placeholder="Search name, MRN, phone, diagnosis..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="filter-tabs">
            {['All', 'Admitted', 'Outpatient', 'Discharged'].map((status) => (
              <button
                key={status}
                type="button"
                className={`filter-tab ${statusFilter === status ? 'active' : ''}`}
                onClick={() => setStatusFilter(status)}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="table-wrap">
          {filtered.length === 0 ? (
            <div className="empty-state">No matching patients found.</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>MRN</th>
                  <th>Patient</th>
                  <th>Age / Sex</th>
                  <th>Blood</th>
                  <th>Attending Doctor</th>
                  <th>Status</th>
                  <th>Last Visit</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => {
                  const doc = doctorMap[p.doctorId];
                  const bed = beds.find((b) => b.patientId === p.id);
                  return (
                    <tr
                      key={p.id}
                      className="clickable"
                      onClick={() => onSelectPatient(p.id)}
                    >
                      <td className="mono">{p.mrn}</td>
                      <td>
                        <div className="cell-primary">{p.name}</div>
                        <div className="cell-sub">
                          {p.diagnosis}
                          {bed ? ` · Bed ${bed.code}` : ''}
                        </div>
                      </td>
                      <td className="tabular">
                        {p.age} / {p.sex}
                      </td>
                      <td className="mono">{p.bloodType}</td>
                      <td>{doc?.name || 'Unassigned'}</td>
                      <td>
                        <StatusBadge status={p.status} />
                      </td>
                      <td className="mono" style={{ color: 'var(--text-secondary)' }}>
                        {p.lastVisit}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {selectedPatient && (
        <PatientDrawer
          patient={selectedPatient}
          doctor={doctorMap[selectedPatient.doctorId]}
          bed={assignedBed}
          onClose={() => onSelectPatient(null)}
          onUpdateStatus={onUpdatePatientStatus}
          onUpdateVitals={onUpdateVitals}
          onAddNote={onAddNote}
        />
      )}
    </div>
  );
}

function PatientDrawer({
  patient,
  doctor,
  bed,
  onClose,
  onUpdateStatus,
  onUpdateVitals,
  onAddNote,
}) {
  const [editingVitals, setEditingVitals] = useState(false);
  const [vitalsDraft, setVitalsDraft] = useState(patient.vitals);
  const [noteText, setNoteText] = useState('');

  const handleSaveVitals = (e) => {
    e.preventDefault();
    onUpdateVitals(patient.id, vitalsDraft);
    setEditingVitals(false);
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    onAddNote(patient.id, noteText.trim(), doctor?.name || 'Front Desk');
    setNoteText('');
  };

  return (
    <div className="overlay" onClick={onClose}>
      <div className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <div>
            <h3 className="drawer-title">{patient.name}</h3>
            <div className="cell-sub mono">
              {patient.mrn} · {patient.age}y {patient.sex} · Blood {patient.bloodType}
            </div>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div className="drawer-body">
          <div className="detail-section">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 10,
              }}
            >
              <StatusBadge status={patient.status} />
              <select
                className="form-control"
                style={{ width: 'auto', padding: '4px 8px', fontSize: 12.5 }}
                value={patient.status}
                onChange={(e) => onUpdateStatus(patient.id, e.target.value)}
              >
                <option value="Outpatient">Outpatient</option>
                <option value="Admitted">Admitted</option>
                <option value="Discharged">Discharged</option>
              </select>
            </div>
            <div className="kv-grid">
              <div>
                <div className="kv-label">Attending Doctor</div>
                <div className="kv-val">{doctor?.name || 'Unassigned'}</div>
              </div>
              <div>
                <div className="kv-label">Assigned Bed</div>
                <div className="kv-val mono">{bed ? `${bed.code} (${bed.ward})` : 'None'}</div>
              </div>
              <div>
                <div className="kv-label">Phone</div>
                <div className="kv-val">{patient.phone}</div>
              </div>
              <div>
                <div className="kv-label">Emergency Contact</div>
                <div className="kv-val">{patient.emergencyContact}</div>
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <div className="kv-label">Primary Diagnosis / Reason</div>
                <div className="kv-val">{patient.diagnosis}</div>
              </div>
            </div>
          </div>

          <div className="detail-section">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 10,
              }}
            >
              <h4 className="detail-heading" style={{ margin: 0 }}>
                Latest Vitals
              </h4>
              {!editingVitals && (
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => {
                    setVitalsDraft(patient.vitals);
                    setEditingVitals(true);
                  }}
                >
                  Update
                </button>
              )}
            </div>

            {editingVitals ? (
              <form onSubmit={handleSaveVitals}>
                <div className="vitals-row" style={{ marginBottom: 8 }}>
                  <div className="form-field">
                    <label className="form-label">BP</label>
                    <input
                      className="form-control mono"
                      value={vitalsDraft.bp}
                      onChange={(e) => setVitalsDraft({ ...vitalsDraft, bp: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">HR</label>
                    <input
                      className="form-control mono"
                      value={vitalsDraft.hr}
                      onChange={(e) => setVitalsDraft({ ...vitalsDraft, hr: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Temp</label>
                    <input
                      className="form-control mono"
                      value={vitalsDraft.temp}
                      onChange={(e) => setVitalsDraft({ ...vitalsDraft, temp: e.target.value })}
                    />
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => setEditingVitals(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-sm btn-primary">
                    Save Vitals
                  </button>
                </div>
              </form>
            ) : (
              <div className="vitals-row">
                <div className="vital-box">
                  <label>Blood Pressure</label>
                  <strong>{patient.vitals.bp}</strong>
                </div>
                <div className="vital-box">
                  <label>Heart Rate</label>
                  <strong>{patient.vitals.hr}</strong>
                </div>
                <div className="vital-box">
                  <label>Temperature</label>
                  <strong>{patient.vitals.temp}</strong>
                </div>
              </div>
            )}
          </div>

          <div className="detail-section">
            <h4 className="detail-heading">Clinical Notes</h4>
            {patient.notes.length === 0 ? (
              <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 0 }}>
                No notes recorded yet.
              </p>
            ) : (
              <div className="note-list">
                {patient.notes.map((n, idx) => (
                  <div key={idx} className="note-item">
                    <div className="note-meta">
                      {n.date} · {n.author}
                    </div>
                    <div>{n.text}</div>
                  </div>
                ))}
              </div>
            )}
            <form onSubmit={handleAddNote} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <textarea
                className="form-control"
                placeholder="Add a progress or nursing note..."
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
              />
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button type="submit" className="btn btn-sm btn-primary">
                  Add Note
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

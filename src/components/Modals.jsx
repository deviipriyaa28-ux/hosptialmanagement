import { useState } from 'react';
import { X } from 'lucide-react';
import { getTodayISO } from '../data/seedData';

export function NewPatientModal({ doctors, onClose, onSave }) {
  const [form, setForm] = useState({
    name: '',
    age: '',
    sex: 'F',
    bloodType: 'O+',
    phone: '',
    emergencyContact: '',
    doctorId: doctors[0]?.id || '',
    status: 'Outpatient',
    diagnosis: '',
    bp: '120/80',
    hr: '72 bpm',
    temp: '36.6 °C',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.age) return;
    onSave({
      name: form.name.trim(),
      age: Number(form.age),
      sex: form.sex,
      bloodType: form.bloodType,
      phone: form.phone.trim() || 'Not listed',
      emergencyContact: form.emergencyContact.trim() || 'Not listed',
      doctorId: form.doctorId,
      status: form.status,
      diagnosis: form.diagnosis.trim() || 'Initial evaluation',
      vitals: {
        bp: form.bp.trim() || '120/80',
        hr: form.hr.trim() || '72 bpm',
        temp: form.temp.trim() || '36.6 °C',
      },
    });
  };

  return (
    <div className="overlay-center" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3 className="modal-title">Register Patient</h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-grid">
              <div className="form-field full">
                <label className="form-label">Full Name *</label>
                <input
                  required
                  className="form-control"
                  placeholder="e.g. Ananya Sharma"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label className="form-label">Age *</label>
                <input
                  required
                  type="number"
                  min="0"
                  max="120"
                  className="form-control"
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label className="form-label">Sex</label>
                <select
                  className="form-control"
                  value={form.sex}
                  onChange={(e) => setForm({ ...form, sex: e.target.value })}
                >
                  <option value="F">Female (F)</option>
                  <option value="M">Male (M)</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-field">
                <label className="form-label">Blood Group</label>
                <select
                  className="form-control"
                  value={form.bloodType}
                  onChange={(e) => setForm({ ...form, bloodType: e.target.value })}
                >
                  {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-field">
                <label className="form-label">Phone</label>
                <input
                  className="form-control"
                  placeholder="555-0148"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
              <div className="form-field full">
                <label className="form-label">Emergency Contact</label>
                <input
                  className="form-control"
                  placeholder="Name and phone number"
                  value={form.emergencyContact}
                  onChange={(e) => setForm({ ...form, emergencyContact: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label className="form-label">Attending Doctor</label>
                <select
                  className="form-control"
                  value={form.doctorId}
                  onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
                >
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({d.department})
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-field">
                <label className="form-label">Admission Status</label>
                <select
                  className="form-control"
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  <option value="Outpatient">Outpatient</option>
                  <option value="Admitted">Admitted</option>
                </select>
              </div>
              <div className="form-field full">
                <label className="form-label">Primary Reason / Diagnosis</label>
                <input
                  className="form-control"
                  placeholder="e.g. Fever and persistent cough"
                  value={form.diagnosis}
                  onChange={(e) => setForm({ ...form, diagnosis: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label className="form-label">BP (mmHg)</label>
                <input
                  className="form-control mono"
                  value={form.bp}
                  onChange={(e) => setForm({ ...form, bp: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label className="form-label">Heart Rate</label>
                <input
                  className="form-control mono"
                  value={form.hr}
                  onChange={(e) => setForm({ ...form, hr: e.target.value })}
                />
              </div>
            </div>
          </div>
          <div className="modal-foot">
            <button type="button" className="btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Register Patient
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function NewAppointmentModal({ patients, doctors, onClose, onSave }) {
  const [form, setForm] = useState({
    patientId: patients[0]?.id || '',
    doctorId: doctors[0]?.id || '',
    date: getTodayISO(),
    time: '11:30',
    reason: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.patientId || !form.doctorId || !form.date || !form.time) return;
    onSave({
      ...form,
      reason: form.reason.trim() || 'Follow-up consultation',
    });
  };

  return (
    <div className="overlay-center" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3 className="modal-title">Book Appointment</h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-grid">
              <div className="form-field full">
                <label className="form-label">Patient *</label>
                <select
                  required
                  className="form-control"
                  value={form.patientId}
                  onChange={(e) => setForm({ ...form, patientId: e.target.value })}
                >
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.mrn})
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-field full">
                <label className="form-label">Doctor *</label>
                <select
                  required
                  className="form-control"
                  value={form.doctorId}
                  onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
                >
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} — {d.department}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-field">
                <label className="form-label">Date *</label>
                <input
                  required
                  type="date"
                  className="form-control"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label className="form-label">Time *</label>
                <input
                  required
                  type="time"
                  className="form-control"
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                />
              </div>
              <div className="form-field full">
                <label className="form-label">Visit Reason</label>
                <input
                  className="form-control"
                  placeholder="e.g. Lab review, post-op suture check"
                  value={form.reason}
                  onChange={(e) => setForm({ ...form, reason: e.target.value })}
                />
              </div>
            </div>
          </div>
          <div className="modal-foot">
            <button type="button" className="btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Appointment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function AssignBedModal({ bed, patients, occupiedPatientIds, onClose, onAssign }) {
  const eligible = patients.filter((p) => !occupiedPatientIds.has(p.id));
  const [patientId, setPatientId] = useState(eligible[0]?.id || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!patientId) return;
    onAssign(bed.id, patientId);
  };

  return (
    <div className="overlay-center" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3 className="modal-title">
            Assign Patient to <span className="mono">{bed.code}</span>
          </h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <p style={{ marginTop: 0, color: 'var(--text-secondary)', fontSize: 13 }}>
              Ward: <strong>{bed.ward}</strong>. Assigning a patient marks them as Admitted.
            </p>
            {eligible.length === 0 ? (
              <div className="empty-state" style={{ padding: '16px 0' }}>
                All registered patients already have an assigned bed. Register a new patient first.
              </div>
            ) : (
              <div className="form-field">
                <label className="form-label">Select Patient</label>
                <select
                  className="form-control"
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
                >
                  {eligible.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.mrn}) — {p.status}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
          <div className="modal-foot">
            <button type="button" className="btn" onClick={onClose}>
              Cancel
            </button>
            {eligible.length > 0 && (
              <button type="submit" className="btn btn-primary">
                Admit to {bed.code}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

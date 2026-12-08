import { useState } from 'react';
import { Search } from 'lucide-react';
import { StatusBadge } from './StatusBadge';

export function StaffView({ doctors, onUpdateDoctorStatus }) {
  const [deptFilter, setDeptFilter] = useState('All');
  const [query, setQuery] = useState('');

  const departments = ['All', ...new Set(doctors.map((d) => d.department))];

  const filtered = doctors.filter((d) => {
    const matchesDept = deptFilter === 'All' || d.department === deptFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      d.name.toLowerCase().includes(q) ||
      d.department.toLowerCase().includes(q) ||
      d.role.toLowerCase().includes(q);
    return matchesDept && matchesQuery;
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Doctors &amp; Staff</h1>
          <p className="page-subtitle">Clinician directory, extensions, and live shift availability</p>
        </div>
      </div>

      <div className="panel">
        <div className="toolbar">
          <div className="search-box">
            <Search size={15} />
            <input
              type="text"
              className="search-input"
              placeholder="Search doctor or department..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="filter-tabs">
            {departments.map((dept) => (
              <button
                key={dept}
                type="button"
                className={`filter-tab ${deptFilter === dept ? 'active' : ''}`}
                onClick={() => setDeptFilter(dept)}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        <div className="staff-grid">
          {filtered.map((doc) => (
            <div key={doc.id} className="staff-card">
              <div className="staff-head">
                <div>
                  <div className="staff-name">{doc.name}</div>
                  <div className="staff-role">
                    {doc.role} · {doc.department}
                  </div>
                </div>
                <StatusBadge status={doc.status} />
              </div>

              <div className="staff-details">
                <div>
                  <span>Room / Desk</span>
                  {doc.room}
                </div>
                <div>
                  <span>Ext.</span>
                  <span className="mono" style={{ display: 'inline', fontSize: 12.5, color: 'inherit' }}>
                    {doc.ext}
                  </span>
                </div>
                <div>
                  <span>Shift</span>
                  <span className="mono" style={{ display: 'inline', fontSize: 12.5, color: 'inherit' }}>
                    {doc.shift}
                  </span>
                </div>
                <div>
                  <span>Update Status</span>
                  <select
                    className="form-control"
                    style={{ padding: '3px 6px', fontSize: 12, marginTop: 2 }}
                    value={doc.status}
                    onChange={(e) => onUpdateDoctorStatus(doc.id, e.target.value)}
                  >
                    <option value="On Duty">On Duty</option>
                    <option value="On Call">On Call</option>
                    <option value="Off Duty">Off Duty</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

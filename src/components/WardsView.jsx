import { useState } from 'react';
import { StatusBadge } from './StatusBadge';
import { AssignBedModal } from './Modals';

export function WardsView({ beds, patients, onAssignBed, onDischargeBed, onMarkBedReady }) {
  const [wardFilter, setWardFilter] = useState('All');
  const [assigningBed, setAssigningBed] = useState(null);

  const patientMap = Object.fromEntries(patients.map((p) => [p.id, p]));
  const occupiedPatientIds = new Set(
    beds.filter((b) => b.status === 'Occupied' && b.patientId).map((b) => b.patientId)
  );

  const wards = ['All', ...new Set(beds.map((b) => b.ward))];
  const visibleBeds = beds.filter((b) => wardFilter === 'All' || b.ward === wardFilter);

  const availableCount = beds.filter((b) => b.status === 'Available').length;
  const occupiedCount = beds.filter((b) => b.status === 'Occupied').length;
  const cleaningCount = beds.filter((b) => b.status === 'Cleaning').length;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Beds &amp; Wards</h1>
          <p className="page-subtitle">
            {occupiedCount} occupied · {availableCount} available · {cleaningCount} cleaning
          </p>
        </div>
      </div>

      <div className="panel">
        <div className="toolbar">
          <div className="filter-tabs">
            {wards.map((ward) => (
              <button
                key={ward}
                type="button"
                className={`filter-tab ${wardFilter === ward ? 'active' : ''}`}
                onClick={() => setWardFilter(ward)}
              >
                {ward}
              </button>
            ))}
          </div>
        </div>

        <div className="bed-grid">
          {visibleBeds.map((bed) => {
            const patient = bed.patientId ? patientMap[bed.patientId] : null;
            return (
              <div
                key={bed.id}
                className={`bed-card ${bed.status === 'Occupied' ? 'occupied' : ''}`}
              >
                <div>
                  <div className="bed-card-top">
                    <span className="bed-code">{bed.code}</span>
                    <StatusBadge status={bed.status} />
                  </div>
                  <div className="bed-ward">{bed.ward}</div>
                </div>

                {bed.status === 'Occupied' && patient ? (
                  <div>
                    <div className="bed-patient">{patient.name}</div>
                    <div className="bed-meta mono">
                      {patient.mrn} · Admitted {bed.admittedAt}
                    </div>
                  </div>
                ) : (
                  <div className="bed-meta">
                    {bed.status === 'Available'
                      ? 'Ready for patient admission'
                      : 'Housekeeping in progress'}
                  </div>
                )}

                <div className="bed-actions">
                  {bed.status === 'Available' && (
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick={() => setAssigningBed(bed)}
                    >
                      Assign Patient
                    </button>
                  )}
                  {bed.status === 'Occupied' && (
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => onDischargeBed(bed.id)}
                    >
                      Discharge Bed
                    </button>
                  )}
                  {bed.status === 'Cleaning' && (
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => onMarkBedReady(bed.id)}
                    >
                      Mark Ready
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {assigningBed && (
        <AssignBedModal
          bed={assigningBed}
          patients={patients}
          occupiedPatientIds={occupiedPatientIds}
          onClose={() => setAssigningBed(null)}
          onAssign={(bedId, patientId) => {
            onAssignBed(bedId, patientId);
            setAssigningBed(null);
          }}
        />
      )}
    </div>
  );
}

const STATUS_TONE = {
  Admitted: 'blue',
  'In Consultation': 'blue',
  Occupied: 'blue',
  Outpatient: 'gray',
  Discharged: 'green',
  Completed: 'green',
  Available: 'green',
  'On Duty': 'green',
  Scheduled: 'gray',
  'Checked In': 'amber',
  'On Call': 'amber',
  Cleaning: 'amber',
  Cancelled: 'red',
  'Off Duty': 'gray',
};

export function StatusBadge({ status }) {
  const tone = STATUS_TONE[status] || 'gray';
  return <span className={`badge badge-${tone}`}>{status}</span>;
}

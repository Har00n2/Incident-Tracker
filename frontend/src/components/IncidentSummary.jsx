function IncidentSummary({ incidents }) {
  const openCount = incidents.filter((incident) => incident.status === 'Open').length;
  const inProgressCount = incidents.filter((incident) => incident.status === 'In Progress').length;
  const criticalCount = incidents.filter((incident) => incident.severity === 'Critical').length;

  return (
    <div className="incident-summary card" aria-label="Incident summary">
      <div>
        <span className="summary-count">{openCount}</span>
        <span className="summary-label">Open</span>
      </div>
      <div>
        <span className="summary-count">{inProgressCount}</span>
        <span className="summary-label">In Progress</span>
      </div>
      <div>
        <span className="summary-count">{criticalCount}</span>
        <span className="summary-label">Critical</span>
      </div>
    </div>
  );
}

export default IncidentSummary;

function IncidentList({ incidents, onStatusChange, onDelete }) {
  if (incidents.length === 0) {
    return <div className="empty-state">No incidents found.</div>;
  }

  return (
    <div className="incident-list">
      {incidents.map((item) => (
        <div key={item._id} className="card incident-card">
          <div className="incident-header">
            <div>
              <span className={`badge severity-${item.severity.toLowerCase()}`}>
                {item.severity}
              </span>
            </div>
            <span className="timestamp">
              {new Date(item.createdAt).toLocaleString()}
            </span>
          </div>

          <h3>{item.title}</h3>
          <p className="description">{item.description}</p>

          <div className="incident-footer">
            <div className="status-control">
              <label>Status: </label>
              <select
                value={item.status}
                onChange={(e) => onStatusChange(item._id, e.target.value)}
                className={`status-select status-${item.status.replace(' ', '-').toLowerCase()}`}
              >
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>

            <button
              className="btn-danger"
              onClick={() => onDelete(item._id)}
              title="Delete Incident"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default IncidentList;

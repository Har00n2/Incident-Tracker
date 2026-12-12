import { useState } from 'react';

function IncidentForm({ onIncidentCreated }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [severity, setSeverity] = useState('Medium');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (title.trim().length < 3) {
      setError('Title must be at least 3 characters long.');
      return;
    }
    if (!description.trim()) {
      setError('Please provide a brief description.');
      return;
    }

    setSubmitting(true);
    try {
      await onIncidentCreated({ title, description, severity });
      setTitle('');
      setDescription('');
      setSeverity('Medium');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to log incident.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      <h2>Log New Incident</h2>
      {error && <div className="error-banner">{error}</div>}

      <div className="form-group">
        <label>Incident Title *</label>
        <input
          type="text"
          placeholder="e.g., Multiple Failed SSH Logins"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Severity</label>
          <select value={severity} onChange={(e) => setSeverity(e.target.value)}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>Description & Initial Findings *</label>
        <textarea
          rows="3"
          placeholder="Describe the anomaly, affected IP/host, or observed behavior..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <button type="submit" className="btn-primary" disabled={submitting}>
        {submitting ? 'Logging...' : '+ Log Incident'}
      </button>
    </form>
  );
}

export default IncidentForm;

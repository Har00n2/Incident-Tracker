import { useState, useEffect } from 'react';
import axios from 'axios';
import IncidentForm from './components/IncidentForm';
import IncidentList from './components/IncidentList';
import IncidentSummary from './components/IncidentSummary';
import './App.css';

const API_URL = 'http://localhost:5000/api/incidents';

function App() {
  const [incidents, setIncidents] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [titleSearch, setTitleSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');

  const fetchIncidents = async () => {
    setLoading(true);
    setApiError('');
    try {
      const response = await axios.get(API_URL, {
        params: { status: statusFilter, severity: severityFilter },
      });
      setIncidents(response.data);
    } catch (err) {
      setApiError('Could not connect to backend server. Make sure Express is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncidents();
  }, [statusFilter, severityFilter]);

  const handleCreateIncident = async (incidentData) => {
    const response = await axios.post(API_URL, incidentData);
    setIncidents([response.data, ...incidents]);
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const response = await axios.patch(`${API_URL}/${id}`, { status: newStatus });
      setIncidents(
        incidents.map((item) => (item._id === id ? response.data : item))
      );
    } catch (err) {
      alert('Failed to update status.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setIncidents(incidents.filter((item) => item._id !== id));
    } catch (err) {
      alert('Failed to delete incident.');
    }
  };

  const filteredIncidents = incidents.filter((incident) => {
    const matchesStatus = statusFilter === 'All' || incident.status === statusFilter;
    const matchesSeverity = severityFilter === 'All' || incident.severity === severityFilter;
    const matchesTitle = incident.title.toLowerCase().includes(titleSearch.trim().toLowerCase());
    return matchesStatus && matchesSeverity && matchesTitle;
  });

  return (
    <div className="container">
      <header className="app-header">
        <h1>Incident Tracker</h1>
        <p>Log, prioritize, and track operational & security incidents</p>
      </header>

      <main className="main-grid">
        <aside>
          <IncidentForm onIncidentCreated={handleCreateIncident} />
        </aside>

        <section>
          <div className="filter-bar card">
            <div>
              <label>Filter Status: </label>
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="All">All Statuses</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>

            <div>
              <label>Filter Severity: </label>
              <select value={severityFilter} onChange={(e) => setSeverityFilter(e.target.value)}>
                <option value="All">All Severities</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>

            <div>
              <label htmlFor="title-search">Search by title: </label>
              <input
                id="title-search"
                type="search"
                placeholder="Search incident titles"
                value={titleSearch}
                onChange={(e) => setTitleSearch(e.target.value)}
              />
            </div>
          </div>

          <IncidentSummary incidents={incidents} />

          {apiError && <div className="error-banner">{apiError}</div>}

          {loading ? (
            <p className="loading-text">Loading incidents...</p>
          ) : (
            <IncidentList
              incidents={filteredIncidents}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;

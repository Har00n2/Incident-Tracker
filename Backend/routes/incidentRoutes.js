const express = require('express');
const router = express.Router();
const Incident = require('../models/Incident');

// GET all incidents (supports optional ?status= or ?severity= filters)
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.status && req.query.status !== 'All') {
      filter.status = req.query.status;
    }
    if (req.query.severity && req.query.severity !== 'All') {
      filter.severity = req.query.severity;
    }

    const incidents = await Incident.find(filter).sort({ createdAt: -1 });
    res.status(200).json(incidents);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch incidents', error: err.message });
  }
});

// POST create a new incident
router.post('/', async (req, res) => {
  try {
    const { title, description, severity, source } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required.' });
    }

    const newIncident = await Incident.create({
      title,
      description,
      severity: severity || 'Medium',
      source: source || 'Manual Entry',
    });

    res.status(201).json(newIncident);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: 'Server error while creating incident', error: err.message });
  }
});

// PATCH update incident status
router.patch('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['Open', 'In Progress', 'Resolved'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value.' });
    }

    const updatedIncident = await Incident.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!updatedIncident) {
      return res.status(404).json({ message: 'Incident not found.' });
    }

    res.status(200).json(updatedIncident);
  } catch (err) {
    res.status(400).json({ message: 'Invalid incident ID or update failed', error: err.message });
  }
});

// DELETE remove an incident
router.delete('/:id', async (req, res) => {
  try {
    const deletedIncident = await Incident.findByIdAndDelete(req.params.id);

    if (!deletedIncident) {
      return res.status(404).json({ message: 'Incident not found.' });
    }

    res.status(200).json({ message: 'Incident deleted successfully', id: req.params.id });
  } catch (err) {
    res.status(400).json({ message: 'Invalid incident ID', error: err.message });
  }
});

module.exports = router;

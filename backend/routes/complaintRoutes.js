import { Router } from 'express';
import dbService from '../services/dbService.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = Router();

const VALID_CATEGORIES = [
  'Hostel',
  'Academics',
  'Facilities',
  'Other',
  'Hostel & Mess',
  'Academics & Examination',
  'Library & Study Spaces',
  'Campus Facilities & Civil',
  'IT Services & WiFi',
  'Security & Transport',
  'General Administration',
];

const VALID_STATUSES = ['Pending', 'In Progress', 'Resolved'];

// GET /api/complaints
router.get('/', protect, async (req, res) => {
  try {
    const complaints = await dbService.getComplaints({
      role: req.user.role,
      userId: req.user.id,
    });
    res.json(complaints);
  } catch (error) {
    console.error('Error fetching complaints:', error);
    res.status(500).json({ message: 'Server error fetching complaints', error: error.message });
  }
});

// POST /api/complaints
router.post('/', protect, async (req, res) => {
  try {
    const { title, description, category } = req.body;

    if (!title || !description || !category) {
      return res.status(400).json({ message: 'Please fill all required fields' });
    }

    if (!VALID_CATEGORIES.includes(category)) {
      return res.status(400).json({ message: 'Invalid category' });
    }

    const createdComplaint = await dbService.createComplaint({
      title: title.trim(),
      description: description.trim(),
      category,
      userId: req.user.id,
    });

    res.status(201).json(createdComplaint);
  } catch (error) {
    console.error('Error creating complaint:', error);
    res.status(500).json({ message: 'Server error creating complaint', error: error.message });
  }
});

// PUT /api/complaints/:id/status
router.put('/:id/status', protect, admin, async (req, res) => {
  try {
    const { status, resolutionNote } = req.body;

    if (!status || !VALID_STATUSES.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    const complaint = await dbService.getComplaintById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    const updatedComplaint = await dbService.updateComplaintStatus(req.params.id, {
      status,
      resolutionNote: resolutionNote ? resolutionNote.trim() : '',
      userId: req.user.id,
    });

    res.json(updatedComplaint);
  } catch (error) {
    console.error('Error updating status:', error);
    res.status(500).json({ message: 'Server error updating status', error: error.message });
  }
});

// GET /api/complaints/:id
router.get('/:id', protect, async (req, res) => {
  try {
    const complaint = await dbService.getComplaintById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    const submittedById = complaint.submittedBy?._id || complaint.submittedBy?.id;
    if (req.user.role !== 'admin' && submittedById !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to view this complaint' });
    }

    res.json(complaint);
  } catch (error) {
    console.error('Error fetching complaint:', error);
    res.status(500).json({ message: 'Server error fetching complaint', error: error.message });
  }
});

// DELETE /api/complaints/:id
router.delete('/:id', protect, async (req, res) => {
  try {
    const complaint = await dbService.getComplaintById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    // Users can only delete their own complaints; admins can delete any
    const submittedById = complaint.submittedBy?._id || complaint.submittedBy?.id;
    if (req.user.role !== 'admin' && submittedById !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this complaint' });
    }

    await dbService.deleteComplaint(req.params.id);
    res.json({ message: 'Complaint deleted successfully' });
  } catch (error) {
    console.error('Error deleting complaint:', error);
    res.status(500).json({ message: 'Server error deleting complaint', error: error.message });
  }
});

export default router;

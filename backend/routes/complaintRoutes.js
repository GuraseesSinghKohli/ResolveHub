import { Router } from 'express';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import multer from 'multer';
import dbService from '../services/dbService.js';
import { supabase, isConfigured } from '../config/supabase.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = process.env.VERCEL
  ? path.join(os.tmpdir(), 'resolvehub-uploads')
  : path.resolve(__dirname, '../uploads');
try {
  fs.mkdirSync(uploadsDir, { recursive: true });
} catch (err) {
  console.warn('Could not create uploads directory:', err.message);
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname) || '';
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${uniqueSuffix}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50 MB per file
    files: 5,
  },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith('image/') || file.mimetype.startsWith('video/')) {
      cb(null, true);
    } else {
      cb(new Error('Only photo and video files are allowed'));
    }
  },
});

const handleMediaUpload = (req, res, next) => {
  upload.array('media', 5)(req, res, (err) => {
    if (!err) return next();
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ message: 'Each file must be 50 MB or smaller' });
      }
      if (err.code === 'LIMIT_FILE_COUNT') {
        return res.status(400).json({ message: 'You can upload up to 5 photos or videos' });
      }
      return res.status(400).json({ message: err.message });
    }
    return res.status(400).json({ message: err.message || 'Invalid file upload' });
  });
};

const cleanupLocalFiles = (files = []) => {
  for (const file of files) {
    if (file?.path && fs.existsSync(file.path)) {
      fs.unlink(file.path, () => {});
    }
  }
};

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
router.post('/', protect, handleMediaUpload, async (req, res) => {
  try {
    const { title, description, category } = req.body;

    if (!title || !description || !category) {
      cleanupLocalFiles(req.files);
      return res.status(400).json({ message: 'Please fill all required fields' });
    }

    if (!VALID_CATEGORIES.includes(category)) {
      cleanupLocalFiles(req.files);
      return res.status(400).json({ message: 'Invalid category' });
    }

    const attachments = [];
    for (const file of req.files || []) {
      const mediaType = file.mimetype.startsWith('video/') ? 'video' : 'image';
      let url = `/api/uploads/${file.filename}`;

      if (isConfigured && supabase) {
        try {
          const fileBuffer = fs.readFileSync(file.path);
          const storagePath = `complaints/${req.user.id}/${file.filename}`;
          let { error: uploadError } = await supabase.storage
            .from('complaint-media')
            .upload(storagePath, fileBuffer, {
              contentType: file.mimetype,
              upsert: false,
            });

          if (uploadError && /bucket|not found/i.test(uploadError.message || '')) {
            await supabase.storage.createBucket('complaint-media', { public: true });
            const retry = await supabase.storage
              .from('complaint-media')
              .upload(storagePath, fileBuffer, {
                contentType: file.mimetype,
                upsert: false,
              });
            uploadError = retry.error;
          }

          if (!uploadError) {
            const { data: publicData } = supabase.storage
              .from('complaint-media')
              .getPublicUrl(storagePath);
            if (publicData?.publicUrl) {
              url = publicData.publicUrl;
              fs.unlink(file.path, () => {});
            }
          } else if (process.env.VERCEL && file.size <= 4 * 1024 * 1024) {
            url = `data:${file.mimetype};base64,${fileBuffer.toString('base64')}`;
            fs.unlink(file.path, () => {});
          }
        } catch (storageErr) {
          console.warn('Supabase storage upload skipped, using fallback path:', storageErr.message);
          if (process.env.VERCEL && file.size <= 4 * 1024 * 1024 && fs.existsSync(file.path)) {
            const fileBuffer = fs.readFileSync(file.path);
            url = `data:${file.mimetype};base64,${fileBuffer.toString('base64')}`;
            fs.unlink(file.path, () => {});
          }
        }
      } else if (process.env.VERCEL && file.size <= 4 * 1024 * 1024 && fs.existsSync(file.path)) {
        const fileBuffer = fs.readFileSync(file.path);
        url = `data:${file.mimetype};base64,${fileBuffer.toString('base64')}`;
        fs.unlink(file.path, () => {});
      }

      attachments.push({
        url,
        type: mediaType,
        mimeType: file.mimetype,
        name: file.originalname,
        size: file.size,
      });
    }

    const createdComplaint = await dbService.createComplaint({
      title: title.trim(),
      description: description.trim(),
      category,
      userId: req.user.id,
      attachments,
    });

    res.status(201).json(createdComplaint);
  } catch (error) {
    cleanupLocalFiles(req.files);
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

// POST /api/complaints/:id/upvote
router.post('/:id/upvote', protect, async (req, res) => {
  try {
    const result = await dbService.toggleUpvote(req.params.id, req.user.id);
    if (!result) {
      return res.status(404).json({ message: 'Complaint not found' });
    }
    if (result.error === 'SELF_UPVOTE') {
      return res.status(400).json({ message: result.message });
    }
    res.json(result);
  } catch (error) {
    console.error('Error toggling upvote:', error);
    res.status(500).json({ message: 'Server error updating upvote', error: error.message });
  }
});

// GET /api/complaints/:id
router.get('/:id', protect, async (req, res) => {
  try {
    const complaint = await dbService.getComplaintById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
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

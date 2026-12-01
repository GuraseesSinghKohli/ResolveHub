import { supabase, isConfigured } from '../config/supabase.js';

// Pre-seeded fallback data for offline / initial development
const initialUsers = [
  {
    id: 'a0000000-0000-0000-0000-000000000001',
    name: 'Gurasees Singh',
    email: 'student@gndec.ac.in',
    // Hash for "password123"
    password: '$2a$10$EiaEBrTWulV9szguQIiB..Rqa922.fXw.fMZCT0VIxOiY.wGaWhaa',
    role: 'user',
    created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
  },
  {
    id: 'a0000000-0000-0000-0000-000000000002',
    name: 'GNDEC Admin Console',
    email: 'admin@gndec.ac.in',
    // Hash for "password123"
    password: '$2a$10$EiaEBrTWulV9szguQIiB..Rqa922.fXw.fMZCT0VIxOiY.wGaWhaa',
    role: 'admin',
    created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
  },
];

const initialComplaints = [
  {
    id: 'c0000000-0000-0000-0000-000000000001',
    title: 'Low Water Pressure in Hostel 4 Second Floor Bathrooms',
    description:
      'Students residing in Hostel No. 4, Block B, second floor have been facing severe low water pressure issues every morning between 6:30 AM to 8:30 AM for the past 3 days.',
    category: 'Hostel & Mess',
    status: 'Resolved',
    submitted_by: 'a0000000-0000-0000-0000-000000000001',
    resolution_note:
      'Plumbing team inspected the overhead booster pump on Block B roof. Air blockage was cleared and pressure regulator replaced. Normal flow restored.',
    created_at: '2026-07-17T09:15:00+05:30',
    updated_at: '2026-07-21T11:20:00+05:30',
  },
  {
    id: 'c0000000-0000-0000-0000-000000000002',
    title: 'Frequent Wi-Fi Disconnections in Central Library 1st Floor',
    description:
      'The GNDEC-Student Wi-Fi network in the reference section of Central Library constantly drops connection every 5-10 minutes, disrupting online research and e-journal reading.',
    category: 'IT Services & WiFi',
    status: 'In Progress',
    submitted_by: 'a0000000-0000-0000-0000-000000000001',
    resolution_note:
      'Network admin dispatched a technician. Access Point AP-LIB-102 firmware was rebooted and frequency channels are being re-tuned to prevent interference.',
    created_at: '2026-07-20T10:40:00+05:30',
    updated_at: '2026-07-21T15:10:00+05:30',
  },
  {
    id: 'c0000000-0000-0000-0000-000000000003',
    title: 'Broken Projector in Mech Block Lecture Hall LH-204',
    description:
      'The ceiling projector in LH-204 has a burnt lamp showing distorted colors, making presentation slides difficult to read during thermodynamics lectures.',
    category: 'Campus Facilities & Civil',
    status: 'Pending',
    submitted_by: 'a0000000-0000-0000-0000-000000000001',
    resolution_note: null,
    created_at: '2026-07-21T11:05:00+05:30',
    updated_at: '2026-07-21T11:05:00+05:30',
  },
];

const initialStatusHistory = [
  {
    id: 'sh000000-0000-0000-0000-000000000001',
    complaint_id: 'c0000000-0000-0000-0000-000000000001',
    status: 'Pending',
    changed_at: '2026-07-17T09:15:00+05:30',
    changed_by: 'a0000000-0000-0000-0000-000000000001',
    note: 'Grievance registered by student',
  },
  {
    id: 'sh000000-0000-0000-0000-000000000002',
    complaint_id: 'c0000000-0000-0000-0000-000000000001',
    status: 'In Progress',
    changed_at: '2026-07-20T14:30:00+05:30',
    changed_by: 'a0000000-0000-0000-0000-000000000002',
    note: 'Assigned to Estate Officer plumbing maintenance team',
  },
  {
    id: 'sh000000-0000-0000-0000-000000000003',
    complaint_id: 'c0000000-0000-0000-0000-000000000001',
    status: 'Resolved',
    changed_at: '2026-07-21T11:20:00+05:30',
    changed_by: 'a0000000-0000-0000-0000-000000000002',
    note: 'Plumbing team inspected the overhead booster pump on Block B roof. Air blockage was cleared and pressure regulator replaced. Normal flow restored.',
  },
  {
    id: 'sh000000-0000-0000-0000-000000000004',
    complaint_id: 'c0000000-0000-0000-0000-000000000002',
    status: 'Pending',
    changed_at: '2026-07-20T10:40:00+05:30',
    changed_by: 'a0000000-0000-0000-0000-000000000001',
    note: 'Grievance registered by student',
  },
  {
    id: 'sh000000-0000-0000-0000-000000000005',
    complaint_id: 'c0000000-0000-0000-0000-000000000002',
    status: 'In Progress',
    changed_at: '2026-07-21T15:10:00+05:30',
    changed_by: 'a0000000-0000-0000-0000-000000000002',
    note: 'Network admin dispatched a technician. Access Point AP-LIB-102 firmware was rebooted and frequency channels are being re-tuned to prevent interference.',
  },
  {
    id: 'sh000000-0000-0000-0000-000000000006',
    complaint_id: 'c0000000-0000-0000-0000-000000000003',
    status: 'Pending',
    changed_at: '2026-07-21T11:05:00+05:30',
    changed_by: 'a0000000-0000-0000-0000-000000000001',
    note: 'Grievance registered by student',
  },
];

// Fallback in-memory store
const memoryStore = {
  users: [...initialUsers],
  complaints: [...initialComplaints],
  statusHistory: [...initialStatusHistory],
};

function formatComplaint(item, userObj, historyItems = []) {
  return {
    _id: item.id,
    id: item.id,
    title: item.title,
    description: item.description,
    category: item.category,
    status: item.status,
    resolutionNote: item.resolution_note || item.resolutionNote || null,
    attachments: Array.isArray(item.attachments) ? item.attachments : [],
    createdAt: item.created_at || item.createdAt,
    updatedAt: item.updated_at || item.updatedAt,
    submittedBy: userObj
      ? {
          _id: userObj.id || userObj._id,
          id: userObj.id || userObj._id,
          name: userObj.name,
          email: userObj.email,
        }
      : null,
    statusHistory: (historyItems || [])
      .sort((a, b) => new Date(a.changed_at) - new Date(b.changed_at))
      .map((h) => ({
        status: h.status,
        changedAt: h.changed_at,
        note: h.note,
      })),
  };
}

export const dbService = {
  /**
   * Find user by email
   */
  async getUserByEmail(email) {
    const cleanEmail = email.trim().toLowerCase();
    if (isConfigured && supabase) {
      try {
        const { data, error } = await supabase
          .from('users')
          .select('*')
          .eq('email', cleanEmail)
          .maybeSingle();
        if (error) {
          console.warn('Supabase query error:', error.message);
        } else if (data) {
          return data;
        }
      } catch (err) {
        console.warn('Supabase query failed, falling back to local store:', err.message);
      }
    }

    return memoryStore.users.find(
      (u) => u.email.toLowerCase() === cleanEmail
    ) || null;
  },

  /**
   * Find user by ID
   */
  async getUserById(id) {
    if (isConfigured && supabase) {
      try {
        const { data, error } = await supabase
          .from('users')
          .select('id, name, email, role')
          .eq('id', id)
          .maybeSingle();
        if (error) {
          console.warn('Supabase getUserById error:', error.message);
        } else if (data) {
          return data;
        }
      } catch (err) {
        console.warn('Supabase getUserById failed, falling back to local store:', err.message);
      }
    }

    const user = memoryStore.users.find((u) => u.id === id);
    if (!user) return null;
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
  },

  /**
   * List complaints (filtered by user if not admin)
   */
  async getComplaints({ role, userId }) {
    if (isConfigured && supabase) {
      try {
        let query = supabase
          .from('complaints')
          .select(`
            id,
            title,
            description,
            category,
            status,
            resolution_note,
            attachments,
            created_at,
            updated_at,
            submitted_by,
            users:submitted_by (
              id,
              name,
              email
            ),
            status_history (
              status,
              changed_at,
              note
            )
          `)
          .order('created_at', { ascending: false });

        if (role !== 'admin') {
          query = query.eq('submitted_by', userId);
        }

        const { data, error } = await query;
        if (!error && data) {
          return data.map((c) => formatComplaint(c, c.users, c.status_history));
        }
      } catch (err) {
        console.warn('Supabase getComplaints failed, falling back to local store:', err.message);
      }
    }

    // Memory store fallback
    const list =
      role === 'admin'
        ? memoryStore.complaints
        : memoryStore.complaints.filter((c) => c.submitted_by === userId);

    return list
      .map((c) => {
        const user = memoryStore.users.find((u) => u.id === c.submitted_by);
        const history = memoryStore.statusHistory.filter(
          (h) => h.complaint_id === c.id
        );
        return formatComplaint(c, user, history);
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  /**
   * Get single complaint by ID
   */
  async getComplaintById(id) {
    if (isConfigured && supabase) {
      try {
        const { data, error } = await supabase
          .from('complaints')
          .select(`
            id,
            title,
            description,
            category,
            status,
            resolution_note,
            attachments,
            created_at,
            updated_at,
            submitted_by,
            users:submitted_by (
              id,
              name,
              email
            ),
            status_history (
              status,
              changed_at,
              note
            )
          `)
          .eq('id', id)
          .maybeSingle();

        if (!error && data) {
          return formatComplaint(data, data.users, data.status_history);
        }
      } catch (err) {
        console.warn('Supabase getComplaintById failed, falling back:', err.message);
      }
    }

    const complaint = memoryStore.complaints.find((c) => c.id === id);
    if (!complaint) return null;
    const user = memoryStore.users.find((u) => u.id === complaint.submitted_by);
    const history = memoryStore.statusHistory.filter(
      (h) => h.complaint_id === complaint.id
    );
    return formatComplaint(complaint, user, history);
  },

  /**
   * Create a new complaint
   */
  async createComplaint({ title, description, category, userId, attachments = [] }) {
    if (isConfigured && supabase) {
      try {
        const { data: newComplaint, error } = await supabase
          .from('complaints')
          .insert({
            title,
            description,
            category,
            status: 'Pending',
            submitted_by: userId,
            attachments,
          })
          .select(`
            id,
            title,
            description,
            category,
            status,
            resolution_note,
            attachments,
            created_at,
            updated_at,
            submitted_by,
            users:submitted_by (
              id,
              name,
              email
            )
          `)
          .single();

        if (!error && newComplaint) {
          await supabase.from('status_history').insert({
            complaint_id: newComplaint.id,
            status: 'Pending',
            changed_by: userId,
            note: 'Grievance submitted by student',
          });

          return formatComplaint(newComplaint, newComplaint.users, [
            {
              status: 'Pending',
              changed_at: new Date().toISOString(),
              note: 'Grievance submitted by student',
            },
          ]);
        }
      } catch (err) {
        console.warn('Supabase createComplaint failed, falling back:', err.message);
      }
    }

    // Memory fallback
    const id = 'c' + Math.random().toString(36).substring(2, 9);
    const now = new Date().toISOString();
    const newEntry = {
      id,
      title,
      description,
      category,
      status: 'Pending',
      submitted_by: userId,
      resolution_note: null,
      attachments,
      created_at: now,
      updated_at: now,
    };
    memoryStore.complaints.unshift(newEntry);

    const historyEntry = {
      id: 'sh' + Math.random().toString(36).substring(2, 9),
      complaint_id: id,
      status: 'Pending',
      changed_at: now,
      changed_by: userId,
      note: 'Grievance submitted by student',
    };
    memoryStore.statusHistory.push(historyEntry);

    const user = memoryStore.users.find((u) => u.id === userId);
    return formatComplaint(newEntry, user, [historyEntry]);
  },

  /**
   * Update complaint status & resolution note
   */
  async updateComplaintStatus(id, { status, resolutionNote, userId }) {
    if (isConfigured && supabase) {
      try {
        const payload = { status };
        if (resolutionNote !== undefined) {
          payload.resolution_note = resolutionNote;
        }

        const { data: updated, error } = await supabase
          .from('complaints')
          .update(payload)
          .eq('id', id)
          .select(`
            id,
            title,
            description,
            category,
            status,
            resolution_note,
            attachments,
            created_at,
            updated_at,
            submitted_by,
            users:submitted_by (
              id,
              name,
              email
            )
          `)
          .single();

        if (!error && updated) {
          await supabase.from('status_history').insert({
            complaint_id: id,
            status,
            changed_by: userId,
            note: resolutionNote || null,
          });

          const { data: history } = await supabase
            .from('status_history')
            .select('status, changed_at, note')
            .eq('complaint_id', id)
            .order('changed_at', { ascending: true });

          return formatComplaint(updated, updated.users, history || []);
        }
      } catch (err) {
        console.warn('Supabase updateComplaintStatus failed, falling back:', err.message);
      }
    }

    // Memory fallback
    const complaint = memoryStore.complaints.find((c) => c.id === id);
    if (!complaint) return null;

    complaint.status = status;
    if (resolutionNote !== undefined) {
      complaint.resolution_note = resolutionNote;
    }
    complaint.updated_at = new Date().toISOString();

    const historyEntry = {
      id: 'sh' + Math.random().toString(36).substring(2, 9),
      complaint_id: id,
      status,
      changed_at: complaint.updated_at,
      changed_by: userId,
      note: resolutionNote || null,
    };
    memoryStore.statusHistory.push(historyEntry);

    const user = memoryStore.users.find((u) => u.id === complaint.submitted_by);
    const history = memoryStore.statusHistory.filter((h) => h.complaint_id === id);
    return formatComplaint(complaint, user, history);
  },

  /**
   * Delete complaint
   */
  async deleteComplaint(id) {
    if (isConfigured && supabase) {
      try {
        const { error } = await supabase
          .from('complaints')
          .delete()
          .eq('id', id);

        if (!error) return true;
      } catch (err) {
        console.warn('Supabase deleteComplaint failed, falling back:', err.message);
      }
    }

    const index = memoryStore.complaints.findIndex((c) => c.id === id);
    if (index === -1) return false;
    memoryStore.complaints.splice(index, 1);
    memoryStore.statusHistory = memoryStore.statusHistory.filter(
      (h) => h.complaint_id !== id
    );
    return true;
  },
};

export default dbService;

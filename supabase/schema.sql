-- ====================================================================
-- ResolveHub - Supabase PostgreSQL Database Schema
-- Guru Nanak Dev Engineering College (GNDEC) Redressal Portal
-- ====================================================================

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. Drop existing tables if rebuilding (clean migration)
DROP TABLE IF EXISTS public.status_history CASCADE;
DROP TABLE IF EXISTS public.complaints CASCADE;
DROP TABLE IF EXISTS public.users CASCADE;

-- 3. Create Users Table
CREATE TABLE public.users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Create Complaints Table
CREATE TABLE public.complaints (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL CHECK (
        category IN (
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
            'General Administration'
        )
    ),
    status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'In Progress', 'Resolved')),
    submitted_by UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    resolution_note TEXT,
    attachments JSONB NOT NULL DEFAULT '[]'::jsonb,
    upvotes JSONB NOT NULL DEFAULT '[]'::jsonb,
    priority TEXT NOT NULL DEFAULT 'Normal' CHECK (priority IN ('Normal', 'High', 'Urgent')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Create Status History Table (Audit Trail)
CREATE TABLE public.status_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    complaint_id UUID NOT NULL REFERENCES public.complaints(id) ON DELETE CASCADE,
    status TEXT NOT NULL CHECK (status IN ('Pending', 'In Progress', 'Resolved')),
    changed_at TIMESTAMPTZ DEFAULT NOW(),
    changed_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
    note TEXT
);

-- 6. Performance Indexes
CREATE INDEX IF NOT EXISTS idx_users_email ON public.users (email);
CREATE INDEX IF NOT EXISTS idx_complaints_submitted_by ON public.complaints (submitted_by);
CREATE INDEX IF NOT EXISTS idx_complaints_status ON public.complaints (status);
CREATE INDEX IF NOT EXISTS idx_complaints_category ON public.complaints (category);
CREATE INDEX IF NOT EXISTS idx_complaints_created_at ON public.complaints (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_status_history_complaint_id ON public.status_history (complaint_id);

-- 7. Trigger Function for Automatic updated_at Timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_users_timestamp
    BEFORE UPDATE ON public.users
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_update_complaints_timestamp
    BEFORE UPDATE ON public.complaints
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- 8. Row Level Security (RLS) Configuration
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.complaints ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.status_history ENABLE ROW LEVEL SECURITY;

-- Permissive policies for backend API & authenticated client operations
CREATE POLICY "Allow public select users" ON public.users FOR SELECT USING (true);
CREATE POLICY "Allow all on users for service role" ON public.users FOR ALL USING (true);

CREATE POLICY "Allow select complaints" ON public.complaints FOR SELECT USING (true);
CREATE POLICY "Allow insert complaints" ON public.complaints FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow update complaints" ON public.complaints FOR UPDATE USING (true);
CREATE POLICY "Allow delete complaints" ON public.complaints FOR DELETE USING (true);

CREATE POLICY "Allow select status_history" ON public.status_history FOR SELECT USING (true);
CREATE POLICY "Allow insert status_history" ON public.status_history FOR INSERT WITH CHECK (true);

-- 9. Initial Seed Data (Institutional GNDEC Demo Accounts)
-- Password for both accounts: password123 (bcrypt salted hash)
INSERT INTO public.users (id, name, email, password, role)
VALUES
    ('a0000000-0000-0000-0000-000000000001', 'Gurasees Singh', 'student@gndec.ac.in', '$2a$10$EiaEBrTWulV9szguQIiB..Rqa922.fXw.fMZCT0VIxOiY.wGaWhaa', 'user'),
    ('a0000000-0000-0000-0000-000000000002', 'GNDEC Admin Console', 'admin@gndec.ac.in', '$2a$10$EiaEBrTWulV9szguQIiB..Rqa922.fXw.fMZCT0VIxOiY.wGaWhaa', 'admin'),
    ('a0000000-0000-0000-0000-000000000003', 'Simranjeet Kaur', 'simran.cse@gndec.ac.in', '$2a$10$EiaEBrTWulV9szguQIiB..Rqa922.fXw.fMZCT0VIxOiY.wGaWhaa', 'user'),
    ('a0000000-0000-0000-0000-000000000004', 'Rohan Sharma', 'rohan.me@gndec.ac.in', '$2a$10$EiaEBrTWulV9szguQIiB..Rqa922.fXw.fMZCT0VIxOiY.wGaWhaa', 'user'),
    ('a0000000-0000-0000-0000-000000000005', 'Ananya Verma', 'ananya.ece@gndec.ac.in', '$2a$10$EiaEBrTWulV9szguQIiB..Rqa922.fXw.fMZCT0VIxOiY.wGaWhaa', 'user'),
    ('a0000000-0000-0000-0000-000000000006', 'Harpreet Gill', 'harpreet.ce@gndec.ac.in', '$2a$10$EiaEBrTWulV9szguQIiB..Rqa922.fXw.fMZCT0VIxOiY.wGaWhaa', 'user'),
    ('a0000000-0000-0000-0000-000000000007', 'Karanbir Singh', 'karan.it@gndec.ac.in', '$2a$10$EiaEBrTWulV9szguQIiB..Rqa922.fXw.fMZCT0VIxOiY.wGaWhaa', 'user'),
    ('a0000000-0000-0000-0000-000000000008', 'Mehakpreet Kaur', 'mehak.ee@gndec.ac.in', '$2a$10$EiaEBrTWulV9szguQIiB..Rqa922.fXw.fMZCT0VIxOiY.wGaWhaa', 'user')
ON CONFLICT (email) DO NOTHING;

-- Initial Seed Complaints
INSERT INTO public.complaints (id, title, description, category, status, submitted_by, resolution_note, attachments, upvotes, priority, created_at, updated_at)
VALUES
    (
        'c0000000-0000-0000-0000-000000000001',
        'Low Water Pressure in Hostel 4 Second Floor Bathrooms',
        'Students residing in Hostel No. 4, Block B, second floor have been facing severe low water pressure issues every morning between 6:30 AM to 8:30 AM for the past 3 days.',
        'Hostel & Mess',
        'Resolved',
        'a0000000-0000-0000-0000-000000000001',
        'Plumbing team inspected the overhead booster pump on Block B roof. Air blockage was cleared and pressure regulator replaced. Normal flow restored.',
        '[]'::jsonb,
        '["a0000000-0000-0000-0000-000000000003","a0000000-0000-0000-0000-000000000004","a0000000-0000-0000-0000-000000000005"]'::jsonb,
        'High',
        '2026-07-17T09:15:00+05:30',
        '2026-07-21T11:20:00+05:30'
    ),
    (
        'c0000000-0000-0000-0000-000000000002',
        'Frequent Wi-Fi Disconnections in Central Library 1st Floor',
        'The GNDEC-Student Wi-Fi network in the reference section of Central Library constantly drops connection every 5-10 minutes, disrupting online research and e-journal reading.',
        'IT Services & WiFi',
        'In Progress',
        'a0000000-0000-0000-0000-000000000001',
        'Network admin dispatched a technician. Access Point AP-LIB-102 firmware was rebooted and frequency channels are being re-tuned to prevent interference.',
        '[]'::jsonb,
        '["a0000000-0000-0000-0000-000000000003","a0000000-0000-0000-0000-000000000004","a0000000-0000-0000-0000-000000000005","a0000000-0000-0000-0000-000000000006","a0000000-0000-0000-0000-000000000007","a0000000-0000-0000-0000-000000000008"]'::jsonb,
        'Urgent',
        '2026-07-20T10:40:00+05:30',
        '2026-07-21T15:10:00+05:30'
    ),
    (
        'c0000000-0000-0000-0000-000000000003',
        'Broken Projector in Mech Block Lecture Hall LH-204',
        'The ceiling projector in LH-204 has a burnt lamp showing distorted colors, making presentation slides difficult to read during thermodynamics lectures.',
        'Campus Facilities & Civil',
        'Pending',
        'a0000000-0000-0000-0000-000000000004',
        NULL,
        '[{"url":"/demo_projector_lh204.jpg","type":"image","mimeType":"image/jpeg","name":"lh204_projector_issue.jpg","size":779497}]'::jsonb,
        '["a0000000-0000-0000-0000-000000000002","a0000000-0000-0000-0000-000000000003","a0000000-0000-0000-0000-000000000005","a0000000-0000-0000-0000-000000000006","a0000000-0000-0000-0000-000000000007","a0000000-0000-0000-0000-000000000008"]'::jsonb,
        'Urgent',
        '2026-07-24T09:30:00+05:30',
        '2026-07-24T09:30:00+05:30'
    ),
    (
        'c0000000-0000-0000-0000-000000000004',
        'Streetlights Non-Functional Near Girls Hostel Gate & Parking',
        'Three consecutive LED streetlight poles along the pathway from the Central Auditorium to the Girls Hostel gate have been out for 5 nights, creating a dark blind spot after 7 PM.',
        'Security & Transport',
        'Pending',
        'a0000000-0000-0000-0000-000000000003',
        NULL,
        '[]'::jsonb,
        '["a0000000-0000-0000-0000-000000000004","a0000000-0000-0000-0000-000000000005","a0000000-0000-0000-0000-000000000006","a0000000-0000-0000-0000-000000000007","a0000000-0000-0000-0000-000000000008"]'::jsonb,
        'High',
        '2026-07-22T08:30:00+05:30',
        '2026-07-22T08:30:00+05:30'
    ),
    (
        'c0000000-0000-0000-0000-000000000005',
        'Insufficient Power Sockets in Reading Hall Wing B',
        'Only 4 out of 16 desk power outlets in Reading Hall Wing B are working. Students preparing for GATE and placements cannot charge laptops during evening study hours.',
        'Library & Study Spaces',
        'Pending',
        'a0000000-0000-0000-0000-000000000005',
        NULL,
        '[]'::jsonb,
        '["a0000000-0000-0000-0000-000000000003","a0000000-0000-0000-0000-000000000006","a0000000-0000-0000-0000-000000000007"]'::jsonb,
        'High',
        '2026-07-22T14:15:00+05:30',
        '2026-07-22T14:15:00+05:30'
    ),
    (
        'c0000000-0000-0000-0000-000000000006',
        'Delay in Re-evaluation Result Update on Student Portal',
        'Applied for 5th-semester Mathematics-III re-evaluation three weeks ago; the updated grade has not yet reflected on the GNDEC examination portal.',
        'Academics & Examination',
        'In Progress',
        'a0000000-0000-0000-0000-000000000006',
        'Examination branch confirmed scripts have been checked; marks tabulation is under final verification.',
        '[]'::jsonb,
        '["a0000000-0000-0000-0000-000000000007"]'::jsonb,
        'Normal',
        '2026-07-19T16:20:00+05:30',
        '2026-07-22T11:00:00+05:30'
    ),
    (
        'c0000000-0000-0000-0000-000000000007',
        'Stray Dogs Gathering Near Student Canteen Outdoor Seating',
        'A pack of stray dogs has been entering the open seating area behind the main canteen during lunch hours, causing safety concerns for students carrying food.',
        'Other',
        'Pending',
        'a0000000-0000-0000-0000-000000000007',
        NULL,
        '[]'::jsonb,
        '["a0000000-0000-0000-0000-000000000003","a0000000-0000-0000-0000-000000000008"]'::jsonb,
        'Normal',
        '2026-07-23T12:10:00+05:30',
        '2026-07-23T12:10:00+05:30'
    )
ON CONFLICT (id) DO NOTHING;

-- Seed Status History for Audit Trail
INSERT INTO public.status_history (complaint_id, status, changed_at, changed_by, note)
VALUES
    ('c0000000-0000-0000-0000-000000000001', 'Pending', '2026-07-17T09:15:00+05:30', 'a0000000-0000-0000-0000-000000000001', 'Grievance registered by student'),
    ('c0000000-0000-0000-0000-000000000001', 'In Progress', '2026-07-20T14:30:00+05:30', 'a0000000-0000-0000-0000-000000000002', 'Assigned to Estate Officer plumbing maintenance team'),
    ('c0000000-0000-0000-0000-000000000001', 'Resolved', '2026-07-21T11:20:00+05:30', 'a0000000-0000-0000-0000-000000000002', 'Plumbing team inspected the overhead booster pump on Block B roof. Air blockage was cleared and pressure regulator replaced. Normal flow restored.'),

    ('c0000000-0000-0000-0000-000000000002', 'Pending', '2026-07-20T10:40:00+05:30', 'a0000000-0000-0000-0000-000000000001', 'Grievance registered by student'),
    ('c0000000-0000-0000-0000-000000000002', 'In Progress', '2026-07-21T15:10:00+05:30', 'a0000000-0000-0000-0000-000000000002', 'Network admin dispatched a technician. Access Point AP-LIB-102 firmware was rebooted and frequency channels are being re-tuned to prevent interference.'),

    ('c0000000-0000-0000-0000-000000000003', 'Pending', '2026-07-21T11:05:00+05:30', 'a0000000-0000-0000-0000-000000000004', 'Grievance registered by student'),
    ('c0000000-0000-0000-0000-000000000004', 'Pending', '2026-07-22T08:30:00+05:30', 'a0000000-0000-0000-0000-000000000003', 'Grievance registered by student'),
    ('c0000000-0000-0000-0000-000000000005', 'Pending', '2026-07-22T14:15:00+05:30', 'a0000000-0000-0000-0000-000000000005', 'Grievance registered by student'),
    ('c0000000-0000-0000-0000-000000000006', 'Pending', '2026-07-19T16:20:00+05:30', 'a0000000-0000-0000-0000-000000000006', 'Grievance registered by student'),
    ('c0000000-0000-0000-0000-000000000006', 'In Progress', '2026-07-22T11:00:00+05:30', 'a0000000-0000-0000-0000-000000000002', 'Examination branch confirmed scripts have been checked; marks tabulation is under final verification.'),
    ('c0000000-0000-0000-0000-000000000007', 'Pending', '2026-07-23T12:10:00+05:30', 'a0000000-0000-0000-0000-000000000007', 'Grievance registered by student');

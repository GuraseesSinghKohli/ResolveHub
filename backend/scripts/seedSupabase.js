import { supabase, isConfigured } from '../config/supabase.js';

async function runSeed() {
  console.log('🚀 ResolveHub Supabase Database Seeder');
  console.log('=======================================');

  if (!isConfigured || !supabase) {
    console.error('❌ Supabase is not configured with live credentials.');
    console.error('   Please provide SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in backend/.env');
    process.exit(1);
  }

  try {
    console.log('1. Checking connection...');
    const { data: test, error: testErr } = await supabase.from('users').select('id').limit(1);
    if (testErr) {
      console.error('❌ Could not query "users" table:', testErr.message);
      console.log('💡 Ensure you have executed "supabase/schema.sql" in your Supabase SQL Editor first.');
      process.exit(1);
    }
    console.log('✅ Connection confirmed.');

    console.log('2. Upserting default institutional users...');
    const users = [
      {
        id: 'a0000000-0000-0000-0000-000000000001',
        name: 'Gurasees Singh',
        email: 'student@gndec.ac.in',
        password: '$2a$10$EiaEBrTWulV9szguQIiB..Rqa922.fXw.fMZCT0VIxOiY.wGaWhaa',
        role: 'user',
      },
      {
        id: 'a0000000-0000-0000-0000-000000000002',
        name: 'GNDEC Admin Console',
        email: 'admin@gndec.ac.in',
        password: '$2a$10$EiaEBrTWulV9szguQIiB..Rqa922.fXw.fMZCT0VIxOiY.wGaWhaa',
        role: 'admin',
      },
    ];

    const { error: userErr } = await supabase.from('users').upsert(users, { onConflict: 'email' });
    if (userErr) throw userErr;
    console.log('✅ Seed users created/verified.');

    console.log('3. Seeding sample campus grievances...');
    const complaints = [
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

    const { error: compErr } = await supabase.from('complaints').upsert(complaints, { onConflict: 'id' });
    if (compErr) throw compErr;
    console.log('✅ Seed complaints created/verified.');

    console.log('🎉 Seeding successfully completed!');
  } catch (error) {
    console.error('❌ Seeding error:', error.message);
    process.exit(1);
  }
}

runSeed();

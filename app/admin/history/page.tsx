'use client';

import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronDown,
  ChevronRight,
  Download,
  Info,
  ListFilter,
  MoreVertical,
} from 'lucide-react';
import { useState } from 'react';

// ─── Data ──────────────────────────────────────────────────────────────

type Status = 'present' | 'late' | 'excused' | 'absent';

const stats = [
  { label: '64 Total Days', value: '100%', tag: 'Base Tracking', barColor: 'bg-slate-300' },
  { label: '47 Present', value: '73.4%', barColor: 'bg-emerald-500', barWidth: 73 },
  { label: '8 Late', value: '12.5%', barColor: 'bg-amber-500', barWidth: 13 },
  { label: '9 Absent', value: '14.1%', barColor: 'bg-rose-500', barWidth: 14 },
];

type AttendanceRecord = {
  date: string;
  day: string;
  status: Status;
  time: string;
  note: string;
  noteRose?: boolean;
};

const records: AttendanceRecord[] = [
  { date: '27 April 2026', day: 'Monday', status: 'present', time: '08:42 AM', note: '—' },
  { date: '24 April 2026', day: 'Friday', status: 'late', time: '09:15 AM', note: 'Transit delay' },
  {
    date: '23 April 2026',
    day: 'Thursday',
    status: 'excused',
    time: '—',
    note: 'Medical appointment',
  },
  {
    date: '22 April 2026',
    day: 'Wednesday',
    status: 'absent',
    time: '—',
    note: 'Unexcused',
    noteRose: true,
  },
  { date: '21 April 2026', day: 'Tuesday', status: 'present', time: '08:55 AM', note: '—' },
  { date: '20 April 2026', day: 'Monday', status: 'present', time: '08:31 AM', note: '—' },
];

const statusPill: Record<string, string> & { [key in Status]: string } = {
  present: 'bg-emerald-50 text-emerald-700',
  late: 'bg-amber-50 text-amber-700',
  excused: 'bg-indigo-50 text-indigo-700',
  absent: 'bg-rose-50 text-rose-700',
} as never;

const distribution = [
  { label: 'Morning Classes', value: 88, color: 'bg-emerald-500' },
  { label: 'Afternoon Workshops', value: 62, color: 'bg-amber-500' },
  { label: 'Remote Sessions', value: 94, color: 'bg-indigo-500' },
];

const Page = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Feb', 'Mar', 'Apr'];
  return (
    <div className="min-h-screen bg-slate-50 px-8 py-8 space-y-6">
      {/* ── Header ───────────────────────────────────────────── */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
            <a href="#" className="hover:text-slate-900 transition">
              Students
            </a>
            <ChevronRight size={14} />
            <a href="#" className="hover:text-slate-900 transition">
              Profile
            </a>
            <ChevronRight size={14} />
            <span className="text-indigo-600 font-medium">History</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            My Attendance History
          </h1>
          <p className="text-sm text-slate-500 mt-1.5">Cohort 3 · Feb 2026 — Present</p>
        </div>

        {/* Date selector */}
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2 text-right">
            Current Focus Date
          </p>
          <button className="flex items-center gap-3 px-4 py-3 bg-white rounded-xl ring-1 ring-slate-200 shadow-sm">
            <Calendar size={16} className="text-indigo-600" />
            <span className="text-sm font-semibold text-slate-900">27 April 2026</span>
            <ChevronDown size={16} className="text-slate-400" />
          </button>
        </div>
      </div>

      {/* ── Stats grid ───────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-5 ring-1 ring-slate-200 shadow-sm">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              {s.label}
            </p>

            <div className="flex items-center justify-between mt-2">
              <p className="text-3xl font-bold text-slate-900">{s.value}</p>
              {s.tag && (
                <span className="text-[10px] font-bold px-2 py-1 rounded-md bg-indigo-50 text-indigo-700 leading-tight">
                  {s.tag}
                </span>
              )}
            </div>

            <div className="mt-3 w-full h-1 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${s.barColor}`}
                style={{ width: `${s.barWidth ?? 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* ── Records table card ───────────────────────────────── */}
      <div className="bg-white rounded-2xl ring-1 ring-slate-200 shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="flex items-center justify-between flex-wrap gap-3 px-6 py-4 border-b border-slate-100">
          {/* Filter tabs */}
          <div className="flex p-1 bg-slate-100 rounded-lg">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-1.5 text-sm font-medium rounded-md transition ${
                  activeFilter === f
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-200 rounded-lg hover:bg-slate-50 transition">
              <ListFilter size={16} />
              Filter
            </button>
            <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-lg shadow-indigo-200 transition">
              <Download size={16} />
              Export CSV
            </button>
          </div>
        </div>

        {/* Column headers */}
        <div className="grid grid-cols-12 gap-4 px-6 py-3 text-[10px] uppercase tracking-wider text-slate-500 font-bold border-b border-slate-100">
          <div className="col-span-2">Date</div>
          <div className="col-span-2">Day</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-2">Check-in Time</div>
          <div className="col-span-3">Note</div>
          <div className="col-span-1 text-right">Actions</div>
        </div>

        {/* Rows */}
        <ul className="divide-y divide-slate-100">
          {records.map((r: AttendanceRecord) => (
            <li
              key={r.date}
              className="grid grid-cols-12 gap-4 items-center px-6 py-4 text-sm hover:bg-slate-50/50 transition"
            >
              <div className="col-span-2 font-medium text-slate-900 tabular-nums">{r.date}</div>
              <div className="col-span-2 text-slate-600">{r.day}</div>
              <div className="col-span-2">
                <span
                  className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${statusPill[r.status]}`}
                >
                  {r.status}
                </span>
              </div>
              <div className="col-span-2 text-slate-700 tabular-nums">{r.time}</div>
              <div
                className={`col-span-3 ${
                  r.noteRose ? 'text-rose-600 font-medium' : 'text-slate-600'
                }`}
              >
                {r.note}
              </div>
              <div className="col-span-1 flex justify-end">
                <button className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-md transition">
                  <MoreVertical size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>

        {/* Pagination */}
        <div className="flex items-center justify-between flex-wrap gap-3 px-6 py-4 border-t border-slate-100">
          <p className="text-sm text-slate-600">
            Showing <span className="font-semibold text-slate-900">1–10</span> of{' '}
            <span className="font-semibold text-slate-900">64</span> records
          </p>

          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-slate-600 ring-1 ring-slate-200 rounded-lg hover:bg-slate-50 transition">
              <ArrowLeft size={14} />
              Previous
            </button>
            {[1, 2, 3, '...', 7].map((p, i) => (
              <button
                key={i}
                className={`w-9 h-9 text-sm rounded-lg transition ${
                  p === 1
                    ? 'bg-indigo-600 text-white font-bold shadow-lg shadow-indigo-200'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {p}
              </button>
            ))}
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-slate-600 ring-1 ring-slate-200 rounded-lg hover:bg-slate-50 transition">
              Next
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* ── Bottom row ───────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Academic Consistency (dark card, 2/3) */}
        <div className="lg:col-span-2 relative overflow-hidden bg-slate-900 text-white rounded-2xl p-7 shadow-lg">
          {/* Decorative tilted square */}
          <div className="absolute right-12 top-1/2 -translate-y-1/2 w-32 h-32 border border-white/10 rounded-2xl rotate-12" />

          <h3 className="text-xl font-bold mb-2 relative">Academic Consistency</h3>
          <p className="text-sm text-slate-300 leading-relaxed max-w-md mb-8 relative">
            Your attendance has remained above 85% for the last 3 months. Keep up the momentum to
            qualify for the excellence badge.
          </p>

          <div className="flex items-center gap-6 flex-wrap relative">
            <div>
              <p className="text-3xl font-bold text-indigo-400">Streak: 12</p>
              <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mt-1">
                Consecutive Days Present
              </p>
            </div>
            <button className="px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-lg shadow-indigo-900/40 transition">
              View Detailed Report
            </button>
          </div>
        </div>

        {/* Attendance Distribution */}
        <div className="bg-white rounded-2xl p-6 ring-1 ring-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-bold text-slate-900">Attendance Distribution</h3>
            <button
              aria-label="More info"
              className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition"
            >
              <Info size={14} />
            </button>
          </div>

          <div className="space-y-4">
            {distribution.map((d) => (
              <div key={d.label}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                    {d.label}
                  </span>
                  <span className="text-sm font-bold text-slate-900">{d.value}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${d.color}`}
                    style={{ width: `${d.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className="flex items-center justify-between flex-wrap gap-3 pt-6 border-t border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 font-medium">
        <span>© 2026 Academy Attendance System</span>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-slate-900 transition">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-slate-900 transition">
            Support
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Page;

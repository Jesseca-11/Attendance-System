'use client';

import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  MoreVertical,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';

// ─── Data ──────────────────────────────────────────────────────────────

type Status = 'present' | 'late' | 'excused' | 'absent';

const stats = [
  {
    label: 'Present',
    value: '6',
    sub: '+12%',
    subColor: 'text-emerald-600',
    icon: CheckCircle2,
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
  },
  {
    label: 'Late',
    value: '1',
    sub: '-2 from yesterday',
    subColor: 'text-slate-500',
    icon: Clock,
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
  },
  {
    label: 'Excused',
    value: '1',
    sub: 'Medical Leave',
    subColor: 'text-slate-500',
    icon: Info,
    iconBg: 'bg-sky-100',
    iconColor: 'text-sky-600',
  },
  {
    label: 'Absent',
    value: '0',
    sub: 'Perfect streak',
    subColor: 'text-emerald-600',
    icon: XCircle,
    iconBg: 'bg-rose-100',
    iconColor: 'text-rose-600',
  },
];

type Row = {
  n: string;
  name: string;
  meta: string;
  initials: string;
  avatarBg: string;
  status: Status;
  time: string;
  note: string;
  noteAmber?: boolean;
  noteSky?: boolean;
  showMarkExcused?: boolean;
};

const rows: Row[] = [
  {
    n: '01',
    name: 'Julian Casablancas',
    meta: 'UX Design · Cohort A',
    initials: 'JC',
    avatarBg: 'bg-slate-700',
    status: 'present',
    time: '08:45 AM',
    note: 'Early bird',
    noteAmber: false,
    noteSky: false,
  },
  {
    n: '02',
    name: 'Sonia Miller',
    meta: 'Product Mgmt · Cohort B',
    initials: 'SM',
    avatarBg: 'bg-emerald-700',
    status: 'present',
    time: '08:58 AM',
    note: '—',
  },
  {
    n: '03',
    name: 'Markus Chen',
    meta: 'Fullstack · Cohort A',
    initials: 'MC',
    avatarBg: 'bg-sky-700',
    status: 'late',
    time: '09:15 AM',
    note: 'Public transit delay',
    noteAmber: true,
    showMarkExcused: true,
  },
  {
    n: '04',
    name: 'David Gahan',
    meta: 'Data Science · Cohort C',
    initials: 'DG',
    avatarBg: 'bg-slate-600',
    status: 'excused',
    time: '—',
    note: 'Pre-approved medical',
    noteSky: true,
  },
  {
    n: '05',
    name: 'Elena Fisher',
    meta: 'UX Design · Cohort A',
    initials: 'EF',
    avatarBg: 'bg-rose-700',
    status: 'present',
    time: '08:30 AM',
    note: '—',
  },
  {
    n: '06',
    name: 'Sarah Connor',
    meta: 'Cybersecurity · Cohort B',
    initials: 'SC',
    avatarBg: 'bg-violet-700',
    status: 'present',
    time: '08:50 AM',
    note: '—',
  },
  {
    n: '07',
    name: 'Arthur Morgan',
    meta: 'Product Mgmt · Cohort B',
    initials: 'AM',
    avatarBg: 'bg-amber-800',
    status: 'present',
    time: '08:55 AM',
    note: '—',
  },
];

const statusPill: Record<Status, string> = {
  present: 'bg-emerald-50 text-emerald-700',
  late: 'bg-amber-50 text-amber-700',
  excused: 'bg-sky-50 text-sky-700',
  absent: 'bg-rose-50 text-rose-700',
};

const Page = () => {
  const [date] = useState('Monday, 27 April 2026');
  return (
    <div className="min-h-screen bg-slate-50 px-8 py-8 space-y-6">
      {/* ── Header ───────────────────────────────────────────── */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Attendance by Date</h1>
          <p className="text-sm text-slate-500 mt-1.5">
            Review student daily presence and manage logs.
          </p>
        </div>

        {/* Date stepper */}
        <div className="flex items-center gap-1 px-2 py-2 bg-white rounded-xl ring-1 ring-slate-200 shadow-sm">
          <button
            aria-label="Previous day"
            className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 transition"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="flex items-center gap-2 px-3">
            <Calendar size={16} className="text-indigo-600" />
            <span className="text-sm font-semibold text-slate-900">{date}</span>
          </div>
          <button
            aria-label="Next day"
            className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 transition"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* ── Stats grid ───────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-5 ring-1 ring-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${s.iconBg}`}
              >
                <s.icon size={20} className={s.iconColor} />
              </div>
              <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                {s.label}
              </p>
            </div>
            <div className="flex items-baseline gap-2">
              <p className="text-3xl font-bold text-slate-900">{s.value}</p>
              <p className={`text-xs font-medium ${s.subColor}`}>{s.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Attendance table ─────────────────────────────────── */}
      <div className="bg-white rounded-2xl ring-1 ring-slate-200 shadow-sm overflow-hidden">
        {/* Column headers */}
        <div className="grid grid-cols-12 gap-4 px-6 py-4 text-sm text-slate-500 font-medium border-b border-slate-100">
          <div className="col-span-1">#</div>
          <div className="col-span-4">Student</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-2">Check-in Time</div>
          <div className="col-span-2">Note</div>
          <div className="col-span-1 text-right">Actions</div>
        </div>

        {/* Rows */}
        <ul className="divide-y divide-slate-100">
          {rows.map((r) => (
            <li
              key={r.n}
              className="grid grid-cols-12 gap-4 items-center px-6 py-4 text-sm hover:bg-slate-50/60 transition"
            >
              {/* # */}
              <div className="col-span-1 text-slate-400 tabular-nums">{r.n}</div>

              {/* Student (avatar + name + meta) */}
              <div className="col-span-4 flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-semibold text-white shrink-0 ${r.avatarBg}`}
                >
                  {r.initials}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate">{r.name}</p>
                  <p className="text-xs text-slate-500 truncate">{r.meta}</p>
                </div>
              </div>

              {/* Status */}
              <div className="col-span-2">
                <span
                  className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${statusPill[r.status]}`}
                >
                  {r.status}
                </span>
              </div>

              {/* Time */}
              <div className="col-span-2 text-slate-700 tabular-nums">{r.time}</div>

              {/* Note */}
              <div
                className={`col-span-2 text-sm italic ${
                  r.noteAmber ? 'text-amber-600' : r.noteSky ? 'text-sky-600' : 'text-slate-500'
                }`}
              >
                {r.note}
              </div>

              {/* Actions */}
              <div className="col-span-1 flex items-center justify-end gap-2">
                {r.showMarkExcused && (
                  <button className="text-[9px] font-bold uppercase tracking-wider px-2 py-1.5 ring-1 ring-slate-200 rounded-md hover:bg-slate-50 transition leading-tight whitespace-nowrap text-slate-700">
                    Mark
                    <br />
                    Excused
                  </button>
                )}
                <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition">
                  Edit
                </button>
                <button
                  aria-label="More"
                  className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-md transition"
                >
                  <MoreVertical size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Page;

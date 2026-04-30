'use client';

import { ArrowLeft, User } from 'lucide-react';
import { useState } from 'react';

// ─── Data ──────────────────────────────────────────────────────────────

type DayStatus = 'present' | 'late' | 'excused' | 'absent' | 'no-class';

type Day = { n: number; status: DayStatus; faded?: boolean };

// April 2026 starts on a Wednesday — but design starts grid on Monday with
// a Mon-1 sample. We follow the design exactly (5-column Mon-Fri grid).
const days: Day[] = [
  // Row 1
  { n: 1, status: 'no-class' },
  { n: 2, status: 'present' },
  { n: 3, status: 'present' },
  { n: 4, status: 'present' },
  { n: 5, status: 'absent' },
  // Row 2
  { n: 8, status: 'present' },
  { n: 9, status: 'present' },
  { n: 10, status: 'late' },
  { n: 11, status: 'present' },
  { n: 12, status: 'present' },
  // Row 3
  { n: 15, status: 'excused' },
  { n: 16, status: 'present' },
  { n: 17, status: 'present' },
  { n: 18, status: 'late' },
  { n: 19, status: 'present' },
  // Row 4
  { n: 22, status: 'present' },
  { n: 23, status: 'absent' },
  { n: 24, status: 'present' },
  { n: 25, status: 'present' },
  { n: 26, status: 'late' },
  // Row 5 (next month bleed)
  { n: 29, status: 'present' },
  { n: 30, status: 'present' },
  { n: 1, status: 'no-class', faded: true },
  { n: 2, status: 'no-class', faded: true },
  { n: 3, status: 'no-class', faded: true },
];

const dayColors: Record<DayStatus, string> = {
  present: 'bg-emerald-500 text-white',
  late: 'bg-amber-500 text-white',
  excused: 'bg-sky-500 text-white',
  absent: 'bg-rose-500 text-white',
  'no-class': 'bg-slate-100 text-slate-400',
};

const legend: { label: string; status: DayStatus }[] = [
  { label: 'Present', status: 'present' },
  { label: 'Late', status: 'late' },
  { label: 'Excused', status: 'excused' },
  { label: 'Absent', status: 'absent' },
  { label: 'No Class', status: 'no-class' },
];

const legendDot: Record<DayStatus, string> = {
  present: 'bg-emerald-500',
  late: 'bg-amber-500',
  excused: 'bg-sky-500',
  absent: 'bg-rose-500',
  'no-class': 'bg-slate-200',
};

const trend = [
  { month: 'FEB', value: 82, active: false },
  { month: 'MAR', value: 78, active: false },
  { month: 'APR', value: 84, active: true },
];

const Page = () => {
  const [activeMonth, setActiveMonth] = useState('Apr');
  const months = ['Feb', 'Mar', 'Apr', 'May', 'Jun'];

  return (
    <div className="min-h-screen bg-slate-50 px-8 py-8 space-y-6">
      {/* ── Header ───────────────────────────────────────────── */}
      <div>
        <a
          href="#"
          className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-slate-500 hover:text-indigo-600 transition mb-3"
        >
          <ArrowLeft size={14} />
          Back to Cohort 3 List
        </a>

        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Monthly Summary</h1>
            <div className="flex items-center gap-3 mt-3">
              <div className="w-10 h-10 rounded-full bg-linear-to-br from-amber-700 to-amber-900 flex items-center justify-center flex-shrink-0">
                <User size={18} className="text-white" />
              </div>
              <div>
                <p className="text-base font-bold text-slate-900">Ada Okafor</p>
                <p className="text-xs text-slate-500">Cohort 3 · ID: STU-8829</p>
              </div>
            </div>
          </div>

          {/* Month tabs */}
          <div className="flex p-1 bg-white rounded-xl ring-1 ring-slate-200 shadow-sm">
            {months.map((m) => (
              <button
                key={m}
                onClick={() => setActiveMonth(m)}
                className={`px-5 py-2 text-sm font-medium rounded-lg transition ${
                  activeMonth === m
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Monthly Performance card ─────────────────────────── */}
      <div className="bg-white rounded-2xl p-6 ring-1 ring-slate-200 shadow-sm">
        <div className="flex items-start justify-between flex-wrap gap-4 mb-5">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
              Monthly Performance
            </p>
            <p className="text-2xl font-bold text-slate-900 mt-1">April 2026</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-indigo-600">84%</p>
            <p className="text-sm text-slate-500">Average Attendance</p>
          </div>
        </div>

        {/* Progress bar with markers */}
        <div className="relative">
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden flex">
            {/* Filled portion to current 84% */}
            <div className="h-full bg-indigo-600" style={{ width: '75%' }} />
            <div className="h-full bg-indigo-400" style={{ width: '9%' }} />
          </div>

          {/* Marker labels */}
          <div className="relative h-5 mt-2 text-[11px] font-medium">
            <span className="absolute left-0 text-slate-500">0%</span>
            <span
              className="absolute -translate-x-1/2 text-indigo-600 font-bold"
              style={{ left: '42%' }}
            >
              Current: 84%
            </span>
            <span className="absolute -translate-x-1/2 text-slate-500" style={{ left: '60%' }}>
              Target: 75%
            </span>
            <span className="absolute -translate-x-1/2 text-slate-500" style={{ left: '82%' }}>
              Distinction: 90%
            </span>
            <span className="absolute right-0 text-slate-500">100%</span>
          </div>
        </div>
      </div>

      {/* ── Stat strips + Daily breakdown ────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left: 4 stat strips in a 2x2 grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* PRESENT */}
          <div className="bg-white rounded-2xl p-5 ring-1 ring-slate-200 shadow-sm border-l-4 border-emerald-500">
            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Present</p>
            <p className="text-3xl font-bold text-emerald-600 mt-2">17</p>
            <p className="text-xs text-slate-500 mt-1">Days</p>
          </div>

          {/* LATE */}
          <div className="bg-white rounded-2xl p-5 ring-1 ring-slate-200 shadow-sm border-l-4 border-amber-500">
            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Late</p>
            <p className="text-3xl font-bold text-amber-600 mt-2">03</p>
            <p className="text-xs text-slate-500 mt-1">Sessions</p>
          </div>

          {/* EXCUSED */}
          <div className="bg-white rounded-2xl p-5 ring-1 ring-slate-200 shadow-sm border-l-4 border-sky-500">
            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Excused</p>
            <p className="text-3xl font-bold text-sky-600 mt-2">01</p>
            <p className="text-xs text-slate-500 mt-1">Medical</p>
          </div>

          {/* ABSENT */}
          <div className="bg-white rounded-2xl p-5 ring-1 ring-slate-200 shadow-sm border-l-4 border-rose-500">
            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Absent</p>
            <p className="text-3xl font-bold text-rose-600 mt-2">02</p>
            <p className="text-xs text-slate-500 mt-1">Unexcused</p>
          </div>
        </div>

        {/* Right: Daily breakdown calendar */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 ring-1 ring-slate-200 shadow-sm">
          {/* Header + legend */}
          <div className="flex items-start justify-between flex-wrap gap-4 mb-5">
            <h3 className="text-lg font-bold text-slate-900">Daily Breakdown</h3>
            <div className="flex items-center gap-3 flex-wrap">
              {legend.map((l) => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <span className={`w-3 h-3 rounded-sm ${legendDot[l.status]}`} />
                  <span className="text-xs text-slate-600">{l.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Day-of-week headers */}
          <div className="grid grid-cols-5 gap-2 mb-2 text-[10px] uppercase tracking-wider text-slate-500 font-bold text-center">
            <div>Mon</div>
            <div>Tue</div>
            <div>Wed</div>
            <div>Thu</div>
            <div>Fri</div>
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-5 gap-2">
            {days.map((d, i) => (
              <div
                key={i}
                className={`aspect-square rounded-lg flex items-center justify-center text-base font-bold ${dayColors[d.status]} ${d.faded ? 'opacity-40' : ''}`}
              >
                {d.n}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Quarterly Attendance Trend ───────────────────────── */}
      <div className="bg-white rounded-2xl p-6 ring-1 ring-slate-200 shadow-sm">
        <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Quarterly Attendance Trend</h3>
            <p className="text-sm text-slate-500 mt-1">
              Analysis of performance relative to academy standards
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-600">
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-0.5 bg-indigo-600" />
              <span>Performance</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-4 border-t border-dashed border-slate-400" />
              <span>Target (75%)</span>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="relative h-72 flex items-end gap-6 pl-12">
          {/* Y-axis labels */}
          <div className="absolute left-0 top-0 bottom-6 w-10 flex flex-col justify-between text-[10px] text-slate-400 text-right pr-2">
            <span>100%</span>
            <span>75%</span>
            <span>50%</span>
            <span>25%</span>
            <span>0%</span>
          </div>

          {/* Target dashed line at 75% */}
          <div className="absolute left-12 right-0 top-1/4 border-t border-dashed border-slate-300" />

          {/* Bars */}
          {trend.map((t) => (
            <div key={t.month} className="flex-1 flex flex-col items-center">
              <div
                className={`w-full rounded-lg flex items-start justify-center pt-3 relative ${
                  t.active ? 'bg-indigo-600' : 'bg-indigo-100'
                }`}
                style={{ height: `${t.value}%` }}
              >
                {/* Performance dot */}
                <div
                  className={`w-3 h-3 rounded-full ring-2 ${
                    t.active ? 'bg-white ring-white' : 'bg-indigo-500 ring-indigo-500'
                  }`}
                />
                {/* Active month gets a circle ring around the dot */}
                {t.active && (
                  <div className="absolute top-3 w-7 h-7 rounded-full ring-2 ring-white -translate-y-2" />
                )}
              </div>
              <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold mt-3">
                {t.month}
              </p>
              <p className="text-sm font-bold text-indigo-600 mt-0.5">{t.value}%</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between flex-wrap gap-3 mt-6 pt-5 border-t border-slate-100">
          <p className="text-sm italic text-slate-600">
            &quot;Ada has shown a positive 6% upward trend in attendance since March.&quot;
          </p>
          <button className="px-5 py-2.5 text-sm font-semibold text-indigo-700 ring-1 ring-indigo-200 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition">
            Generate PDF Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default Page;

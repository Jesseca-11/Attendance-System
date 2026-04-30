import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ListFilter,
  Plus,
  User,
} from 'lucide-react';

// ─── Data ──────────────────────────────────────────────────────────────

type StudentTier = 'good' | 'at-risk' | 'critical';

type Student = {
  name: string;
  email: string;
  attendance: number;
  present: number;
  late: number;
  absent: number;
  tier: StudentTier;
};

const students: Student[] = [
  {
    name: 'Sarah Jenkins',
    email: 's.jenkins@academy.edu',
    attendance: 84,
    present: 42,
    late: 3,
    absent: 5,
    tier: 'good',
  },
  {
    name: 'Marcus Zhao',
    email: 'm.zhao@academy.edu',
    attendance: 80,
    present: 40,
    late: 8,
    absent: 2,
    tier: 'good',
  },
  {
    name: 'Elena Rodriguez',
    email: 'e.rodriguez@academy.edu',
    attendance: 75,
    present: 35,
    late: 2,
    absent: 13,
    tier: 'at-risk',
  },
  {
    name: 'David Thompson',
    email: 'd.thompson@academy.edu',
    attendance: 72,
    present: 36,
    late: 4,
    absent: 10,
    tier: 'at-risk',
  },
  {
    name: 'Chloe Walters',
    email: 'c.walters@academy.edu',
    attendance: 70,
    present: 35,
    late: 1,
    absent: 14,
    tier: 'at-risk',
  },
  {
    name: "James O'Connor",
    email: 'j.oconnor@academy.edu',
    attendance: 68,
    present: 34,
    late: 0,
    absent: 16,
    tier: 'critical',
  },
  {
    name: 'Aria Montgomery',
    email: 'a.monty@academy.edu',
    attendance: 65,
    present: 32,
    late: 2,
    absent: 16,
    tier: 'critical',
  },
  {
    name: 'Oliver Khan',
    email: 'o.khan@academy.edu',
    attendance: 60,
    present: 30,
    late: 5,
    absent: 15,
    tier: 'critical',
  },
];

const tierStyles: Record<
  StudentTier,
  { ring: string; pillBg: string; pillText: string; label: string }
> = {
  good: {
    ring: 'stroke-emerald-500',
    pillBg: 'bg-emerald-50',
    pillText: 'text-emerald-700',
    label: 'Good',
  },
  'at-risk': {
    ring: 'stroke-amber-500',
    pillBg: 'bg-amber-50',
    pillText: 'text-amber-700',
    label: 'At Risk',
  },
  critical: {
    ring: 'stroke-rose-500',
    pillBg: 'bg-rose-50',
    pillText: 'text-rose-700',
    label: 'Critical',
  },
};

// ─── Attendance ring SVG ───────────────────────────────────────────────

const AttendanceRing = ({ percent, tier }: { percent: number; tier: StudentTier }) => {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="relative w-24 h-24 shrink-0">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        {/* Track */}
        <circle
          cx="50"
          cy="50"
          r={radius}
          className="stroke-slate-100"
          strokeWidth="8"
          fill="none"
        />
        {/* Progress */}
        <circle
          cx="50"
          cy="50"
          r={radius}
          className={tierStyles[tier].ring}
          strokeWidth="8"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-lg font-bold text-slate-900">{percent}%</span>
      </div>
    </div>
  );
};

const Page = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-8 py-8">
      {/* ── Header ───────────────────────────────────────────── */}
      <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Students</h1>
          <p className="text-sm text-slate-500 mt-1.5 max-w-2xl">
            Manage academic records and monitoring attendance health across all active cohorts.
          </p>
        </div>

        <button className="flex items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-indigo-200 transition">
          <Plus size={18} />
          Add Student
        </button>
      </div>

      {/* ── Filter bar ───────────────────────────────────────── */}
      <div className="flex items-center justify-between flex-wrap gap-3 px-5 py-4 bg-white rounded-xl ring-1 ring-slate-200 shadow-sm mb-5">
        <div className="flex items-center gap-3 flex-wrap">
          <button className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition">
            <ListFilter size={14} className="text-slate-500" />
            <span>All Cohorts</span>
            <ChevronDown size={14} className="text-slate-500" />
          </button>

          <button className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition">
            <ListFilter size={14} className="text-slate-500" />
            <span>Attendance: High to Low</span>
            <ChevronDown size={14} className="text-slate-500" />
          </button>
        </div>

        <p className="text-sm text-slate-500">
          Showing <span className="font-semibold text-slate-700">8</span> of{' '}
          <span className="font-semibold text-slate-700">1,240</span> students
        </p>
      </div>

      {/* ── Students grid ────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {students.map((s) => {
          const t = tierStyles[s.tier];
          return (
            <div
              key={s.email}
              className="bg-white rounded-2xl p-5 ring-1 ring-slate-200 shadow-sm flex items-start gap-5"
            >
              {/* Ring */}
              <AttendanceRing percent={s.attendance} tier={s.tier} />

              {/* Body */}
              <div className="flex-1 min-w-0">
                {/* Name row */}
                <div className="flex items-start justify-between gap-3 mb-1">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {/* Avatar */}
                    <div className="w-9 h-9 rounded-full bg-linear-to-br from-slate-200 to-slate-300 flex items-center justify-center shrink-0">
                      <User size={18} className="text-slate-600" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-base font-bold text-slate-900 truncate">{s.name}</p>
                      <p className="text-xs text-slate-500 truncate">{s.email}</p>
                    </div>
                  </div>

                  {/* Tier pill */}
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md whitespace-nowrap ${t.pillBg} ${t.pillText}`}
                  >
                    {t.label}
                  </span>
                </div>

                {/* Stats row */}
                <div className="flex items-center gap-2 mt-3 mb-3 flex-wrap">
                  <span className="text-xs text-slate-600 px-2 py-0.5 bg-slate-50 rounded-md">
                    Present: <span className="font-semibold text-slate-900">{s.present}</span>
                  </span>
                  <span className="text-xs text-slate-600 px-2 py-0.5 bg-slate-50 rounded-md">
                    Late: <span className="font-semibold text-slate-900">{s.late}</span>
                  </span>
                  <span className="text-xs text-slate-600 px-2 py-0.5 bg-slate-50 rounded-md">
                    Absent: <span className="font-semibold text-slate-900">{s.absent}</span>
                  </span>
                </div>

                {/* View profile link */}
                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition"
                >
                  View Profile
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Footer ───────────────────────────────────────────── */}
      <div className="flex items-center justify-between flex-wrap gap-4 mt-8 pt-6 border-t border-slate-200">
        {/* Legend */}
        <div className="flex items-center gap-5 flex-wrap">
          <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
            Attendance Legend:
          </span>
          <div className="flex items-center gap-1.5 text-sm text-slate-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Good (&gt;80%)
          </div>
          <div className="flex items-center gap-1.5 text-sm text-slate-700">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            At Risk (70–80%)
          </div>
          <div className="flex items-center gap-1.5 text-sm text-slate-700">
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            Critical (&lt;70%)
          </div>
        </div>

        {/* Pagination */}
        <div className="flex items-center gap-2">
          <button
            aria-label="Previous page"
            className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50 transition"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="px-4 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-200 bg-white rounded-lg">
            Page <span className="font-bold text-slate-900">1</span> of 155
          </div>
          <button
            aria-label="Next page"
            className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50 transition"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Page;

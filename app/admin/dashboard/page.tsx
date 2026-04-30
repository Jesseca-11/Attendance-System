import {
  Calendar,
  CheckCircle2,
  Clock,
  GraduationCap,
  MoreVertical,
  Users,
  XCircle,
} from 'lucide-react';

const stats = [
  {
    label: 'Total Students',
    value: '8',
    sub: 'Full cohort enrollment',
    icon: Users,
    iconBg: 'bg-indigo-100',
    iconColor: 'text-indigo-600',
  },
  {
    label: 'Present Today',
    value: '6',
    badge: '75%',
    badgeColor: 'text-emerald-600',
    sub: 'Verified on campus',
    icon: CheckCircle2,
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
  },
  {
    label: 'Late Today',
    value: '1',
    badge: '12.5%',
    badgeColor: 'text-amber-600',
    sub: 'Arrived after 9:00 AM',
    icon: Clock,
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
  },
  {
    label: 'Absent Today',
    value: '1',
    badge: '12.5%',
    badgeColor: 'text-rose-600',
    sub: 'No check-in recorded',
    icon: XCircle,
    iconBg: 'bg-rose-100',
    iconColor: 'text-rose-600',
  },
];

const attendance = [
  { initials: 'AA', name: 'Adebayo Akande', time: '08:42 AM', status: 'present' },
  { initials: 'EO', name: 'Emeka Okafor', time: '08:55 AM', status: 'present' },
  { initials: 'NB', name: 'Ngozi Bello', time: '09:15 AM', status: 'late' },
  { initials: 'SA', name: 'Seun Ajayi', time: '—', status: 'absent' },
  { initials: 'CI', name: 'Chioma Ifeanyi', time: '08:30 AM', status: 'present' },
  { initials: 'TK', name: 'Tunde Kalu', time: '08:45 AM', status: 'present' },
  { initials: 'YF', name: 'Yemi Fashola', time: '08:50 AM', status: 'present' },
  { initials: 'DM', name: 'Daniel Musa', time: '08:58 AM', status: 'present' },
];

const atRisk = [
  {
    initials: 'NB',
    name: 'Ngozi Bello',
    note: '3 absences this month',
    rate: '70%',
    iconBg: 'bg-rose-100',
    iconColor: 'text-rose-600',
  },
  {
    initials: 'SA',
    name: 'Seun Ajayi',
    note: 'Critical threshold',
    rate: '60%',
    iconBg: 'bg-rose-100',
    iconColor: 'text-rose-600',
  },
];

const statusPill: Record<string, string> = {
  present: 'bg-emerald-50 text-emerald-700',
  late: 'bg-amber-50 text-amber-700',
  absent: 'bg-rose-50 text-rose-700',
};

// 30 cells for the heatmap, with a few absent/late mixed in
const heatmap: ('present' | 'late' | 'absent')[] = [
  'present',
  'present',
  'present',
  'absent',
  'present',
  'present',
  'present',
  'late',
  'present',
  'present',
  'present',
  'present',
  'present',
  'absent',
  'present',
  'present',
  'late',
  'present',
  'present',
  'present',
  'present',
  'present',
  'present',
  'absent',
  'present',
  'present',
  'present',
  'present',
  'present',
  'present',
];

const heatmapColor: Record<string, string> = {
  present: 'bg-indigo-600',
  late: 'bg-indigo-200',
  absent: 'bg-slate-100',
};

const Page = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-8 py-8 space-y-6">
      {/* ── Page header ───────────────────────────────────────── */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
          <div className="flex items-center gap-2 mt-1.5 text-sm text-slate-500">
            <GraduationCap size={16} className="text-indigo-600" />
            <span>Frontend Engineering · Cohort 3 · 2026</span>
          </div>
        </div>

        <div className="flex items-center gap-2 px-4 py-2.5 bg-white rounded-xl ring-1 ring-slate-200 shadow-sm text-sm text-slate-700">
          <Calendar size={16} className="text-indigo-600" />
          <span className="font-medium">Wednesday, May 12, 2026</span>
        </div>
      </div>

      {/* ── Stats grid ────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-white p-5 rounded-2xl ring-1 ring-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${s.iconBg}`}>
                <s.icon size={20} className={s.iconColor} />
              </div>
              <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                {s.label}
              </p>
            </div>
            <div className="flex items-baseline gap-2">
              <p className="text-3xl font-bold text-slate-900">{s.value}</p>
              {s.badge && (
                <span className={`text-sm font-semibold ${s.badgeColor}`}>{s.badge}</span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-1.5">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* ── Today's Attendance + Side panels ──────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attendance table */}
        <div className="lg:col-span-2 bg-white rounded-2xl ring-1 ring-slate-200 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-5">
            <h2 className="text-lg font-bold text-slate-900">Today&apos;s Attendance</h2>
            <a href="#" className="text-sm font-medium text-indigo-600 hover:underline">
              View All Records
            </a>
          </div>

          {/* Column headers */}
          <div className="grid grid-cols-12 gap-4 px-6 pb-3 text-[10px] uppercase tracking-wider text-slate-500 font-bold border-b border-slate-100">
            <div className="col-span-5">Student Name</div>
            <div className="col-span-3">Check-in Time</div>
            <div className="col-span-3">Status</div>
            <div className="col-span-1 text-right">Actions</div>
          </div>

          {/* Rows */}
          <ul className="divide-y divide-slate-100">
            {attendance.map((s) => (
              <li key={s.name} className="grid grid-cols-12 gap-4 items-center px-6 py-3.5">
                <div className="col-span-5 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-xs font-semibold text-slate-600">
                    {s.initials}
                  </div>
                  <span className="text-sm font-medium text-slate-900">{s.name}</span>
                </div>
                <div className="col-span-3 text-sm text-slate-600 tabular-nums">{s.time}</div>
                <div className="col-span-3">
                  <span
                    className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${statusPill[s.status]}`}
                  >
                    {s.status}
                  </span>
                </div>
                <div className="col-span-1 flex justify-end">
                  <button className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-md transition">
                    <MoreVertical size={16} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right column: Cohort Overview + Students At Risk */}
        <div className="space-y-6">
          {/* Cohort Overview (dark card) */}
          <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-lg font-bold mb-5">Cohort Overview</h3>

            <div className="mb-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-300">Overall Attendance Rate</span>
                <span className="text-base font-bold">82%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full w-[82%] bg-indigo-500 rounded-full" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="p-3 rounded-xl bg-slate-800/60 ring-1 ring-slate-700">
                <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                  Week 18 Avg
                </p>
                <p className="text-xl font-bold mt-1">88.5%</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/60 ring-1 ring-slate-700">
                <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                  Target
                </p>
                <p className="text-xl font-bold mt-1 text-emerald-400">95%</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm pt-4 border-t border-slate-700">
              <span className="text-slate-300">Next Assessment</span>
              <span className="font-semibold">May 15, 2026</span>
            </div>
          </div>

          {/* Students At Risk */}
          <div className="bg-white rounded-2xl p-6 ring-1 ring-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-slate-900">Students At Risk</h3>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md bg-rose-50 text-rose-700">
                Urgent
              </span>
            </div>

            <ul className="space-y-4">
              {atRisk.map((r) => (
                <li key={r.name} className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-semibold ${r.iconBg} ${r.iconColor}`}
                  >
                    {r.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900">{r.name}</p>
                    <p className="text-xs text-slate-500">{r.note}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-base font-bold text-rose-600">{r.rate}</p>
                    <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                      Attendance
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <button className="mt-6 w-full py-2.5 text-sm font-medium text-slate-700 ring-1 ring-slate-200 rounded-lg hover:bg-slate-50 transition">
              Generate Warning Reports
            </button>
          </div>
        </div>
      </div>

      {/* ── Cohort Activity Heatmap ───────────────────────────── */}
      <div className="bg-white rounded-2xl p-6 ring-1 ring-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
          <h2 className="text-lg font-bold text-slate-900">Cohort Activity Heatmap</h2>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-slate-100" />
              Absent
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-indigo-200" />
              Late
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-indigo-600" />
              Present
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-2">
          {heatmap.map((status, idx) => (
            <div key={idx} className={`aspect-square rounded-md ${heatmapColor[status]}`} />
          ))}
        </div>

        <p className="mt-4 text-xs text-slate-500 italic">
          Daily status aggregate for Frontend Engineering Cohort 3 (Last 30 Days)
        </p>
      </div>
    </div>
  );
};

export default Page;

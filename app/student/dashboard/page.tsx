'use client';
import React, { useState } from 'react';
import {
  Calendar,
  TrendingUp,
  CheckCircle2,
  Clock,
  XCircle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const stats = [
  {
    label: 'Overall Attendance',
    value: '84%',
    icon: TrendingUp,
    iconBg: 'bg-indigo-100',
    iconColor: 'text-indigo-600',
    badge: '+2.4%',
  },
  {
    label: 'Days Present',
    value: '47',
    icon: CheckCircle2,
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
  },
  {
    label: 'Late Arrivals',
    value: '8',
    icon: Clock,
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
  },
  {
    label: 'Absent Days',
    value: '9',
    icon: XCircle,
    iconBg: 'bg-rose-100',
    iconColor: 'text-rose-600',
  },
];
const activity = [
  { day: 'Monday,', date: 'May 15', time: 'In: 08:52 AM', status: 'present' },
  { day: 'Friday,', date: 'May 12', time: 'In: 08:45 AM', status: 'present' },
  { day: 'Thursday,', date: 'May 11', time: 'In: 09:12 AM', status: 'late' },
  { day: 'Wednesday,', date: 'May 10', time: 'In: 08:30 AM', status: 'present' },
  { day: 'Tuesday,', date: 'May 09', time: 'No Record', status: 'absent' },
];
const statusStyles: Record<
  string,
  { dot: string; iconBg: string; pillBg: string; pillText: string; Icon: typeof CheckCircle2 }
> = {
  present: {
    dot: 'text-emerald-600',
    iconBg: 'bg-emerald-100',
    pillBg: 'bg-emerald-50',
    pillText: 'text-emerald-700',
    Icon: CheckCircle2,
  },
  late: {
    dot: 'text-amber-600',
    iconBg: 'bg-amber-100',
    pillBg: 'bg-amber-50',
    pillText: 'text-amber-700',
    Icon: Clock,
  },
  absent: {
    dot: 'text-rose-600',
    iconBg: 'bg-rose-100',
    pillBg: 'bg-rose-50',
    pillText: 'text-rose-700',
    Icon: XCircle,
  },
};
const Page = () => {
  return (
    <div className="p-8 space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((s) => (
          <div key={s.label} className="bg-white p-5 rounded-2xl ring-1 ring-slate-200 shadow-sm">
            <div className="flex items-start justify-between mb-6">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${s.iconBg}`}>
                <s.icon size={20} className={s.iconColor} />
              </div>
              {s.badge && (
                <span className="px-2 py-0.5 text-xs font-medium text-emerald-700 bg-emerald-50 rounded-md">
                  {s.badge}
                </span>
              )}
            </div>
            <p className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">
              {s.label}
            </p>
            <p className="text-3xl font-bold mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Attendance */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 ring-1 ring-slate-200 shadow-sm max-h-100 ">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold">Monthly Attendance</h3>
              <p className="text-sm text-slate-500">Performance tracking for the last 3 months</p>
            </div>
            <div className="flex gap-2">
              <button className="w-9 h-9 flex items-center justify-center rounded-lg ring-1 ring-slate-200 text-slate-500 hover:bg-slate-50 transition">
                <ChevronLeft size={18} />
              </button>
              <button className="w-9 h-9 flex items-center justify-center rounded-lg ring-1 ring-slate-200 text-slate-500 hover:bg-slate-50 transition">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
          {/* <MonthlyChart /> */}
          <div className="flex justify-around text-sm text-slate-500 border-t border-slate-100 pt-3 -mt-2">
            <span>Feb</span>
            <span>Mar</span>
            <span>Apr</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 ring-1 ring-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold">Recent Activity</h3>
          <p className="text-sm text-slate-500 mb-5">Your last 5 check-ins</p>

          <ul className="space-y-4">
            {activity.map((a) => {
              const s = statusStyles[a.status];
              return (
                <li key={a.day + a.date} className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center ${s.iconBg}`}
                  >
                    <s.Icon size={18} className={s.dot} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold leading-tight">
                      {a.day}
                      <br />
                      {a.date}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{a.time}</p>
                  </div>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md ${s.pillBg} ${s.pillText}`}
                  >
                    {a.status}
                  </span>
                </li>
              );
            })}
          </ul>

          <button className="mt-6 w-full py-2.5 text-sm font-medium text-slate-700 ring-1 ring-slate-200 rounded-lg hover:bg-slate-50 transition">
            View All Records
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cohort Milestones (gradient card) */}
        <div className="relative overflow-hidden bg-linear-to-br from-indigo-600 to-violet-600 text-white rounded-2xl p-6 shadow-lg">
          <div className="relative z-10">
            <h3 className="text-lg font-semibold mb-2">Cohort Milestones</h3>
            <p className="text-sm text-indigo-100 mb-6 max-w-xs">
              You ve completed 75% of your current modules attendance requirements.
            </p>
            <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full w-3/4 bg-white rounded-full" />
            </div>
          </div>
          {/* Decorative star */}
          <svg
            className="absolute -bottom-2 -right-2 text-white/20"
            width="80"
            height="80"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 0 L14 9 L24 12 L14 15 L12 24 L10 15 L0 12 L10 9 Z" />
          </svg>
        </div>

        <div className="bg-white rounded-2xl p-6 ring-1 ring-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
            <Calendar size={22} className="text-amber-600" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-wider text-amber-600 font-bold">
              Reminder
            </p>
            <p className="font-semibold mt-0.5">Module 4 Review</p>
            <p className="text-sm text-slate-500">Tomorrow · 10:00 AM</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 ring-1 ring-slate-200 shadow-sm flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-linear-to-br from-slate-700 to-slate-900 shrink-0" />
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-wider text-indigo-600 font-bold">
              Feedback
            </p>
            <p className="text-sm font-medium italic mt-1 text-slate-800">
              Weldone Ada! Great consistency this week, Ada! Keep it up.
            </p>
            <p className="text-xs text-slate-500 mt-2">— Prof. Sarah Jenkins</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;

'use client';

import {
  AlertTriangle,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  RefreshCw,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { useState } from 'react';

const cohorts = [
  'Frontend Engineering · Cohort 3',
  'Backend Engineering · Cohort 5',
  'Data Science · Cohort 2',
  'Product Design · Cohort 4',
];

const generateTempPassword = () => {
  const words = ['Welcome', 'Sunrise', 'Galaxy', 'Northern', 'Crimson', 'Harbor'];
  const word = words[Math.floor(Math.random() * words.length)];
  const num = Math.floor(2024 + Math.random() * 3);
  return `${word}Academy${num}!`;
};

const Page = () => {
  const [tempPassword, setTempPassword] = useState('WelcomeAcademy2024!');
  const [showSuccess, setShowSuccess] = useState(true);
  return (
    <div className="min-h-screen bg-slate-50 px-8 py-8">
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_20rem] gap-8 max-w-7xl">
        {/* ── Main column ─────────────────────────────────────── */}
        <div>
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
            <a href="#" className="hover:text-slate-900 transition">
              Students
            </a>
            <ChevronRight size={14} />
            <span className="text-slate-700">Add New Student</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Add New Student</h1>
          <p className="text-sm text-slate-500 mt-1.5">
            Register a new student to the academy attendance system.
          </p>

          {/* Form card */}
          <form className="mt-6 bg-white rounded-2xl ring-1 ring-slate-200 shadow-sm overflow-hidden">
            {/* ── Personal Details ─────────────────── */}
            <section className="p-8 border-b border-slate-100">
              <div className="flex items-center gap-2.5 mb-6">
                <User size={20} className="text-indigo-600" />
                <h2 className="text-lg font-bold text-slate-900">Personal Details</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="full-name"
                    className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="full-name"
                    type="text"
                    placeholder="e.g. Ada Okafor"
                    className="w-full px-4 py-3 bg-slate-50 ring-1 ring-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="ada.okafor@example.com"
                    className="w-full px-4 py-3 bg-slate-50 ring-1 ring-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
                  />
                </div>
              </div>

              {/* Temporary password */}
              <div className="mt-5">
                <label
                  htmlFor="temp-password"
                  className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-2"
                >
                  Temporary Password
                </label>
                <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 ring-1 ring-slate-200 rounded-lg">
                  <input
                    id="temp-password"
                    type="text"
                    value={tempPassword}
                    onChange={(e) => setTempPassword(e.target.value)}
                    className="flex-1 bg-transparent text-sm font-mono text-slate-900 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setTempPassword(generateTempPassword())}
                    className="flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition"
                  >
                    <RefreshCw size={14} />
                    Regenerate
                  </button>
                </div>
              </div>

              {/* Warning callout */}
              <div className="mt-5 flex items-start gap-3 p-4 bg-amber-50 ring-1 ring-amber-200 rounded-lg">
                <AlertTriangle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-amber-900 leading-relaxed">
                  <span className="font-bold">Important:</span> This password is shown in plain
                  text. Please ensure the student changes it immediately upon their first successful
                  login.
                </p>
              </div>
            </section>

            {/* ── Cohort Assignment ──────────────────── */}
            <section className="p-8">
              <div className="flex items-center gap-2.5 mb-6">
                <GraduationCap size={20} className="text-indigo-600" />
                <h2 className="text-lg font-bold text-slate-900">Cohort Assignment</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Select Cohort */}
                <div>
                  <label
                    htmlFor="cohort"
                    className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-2"
                  >
                    Select Cohort
                  </label>
                  <select
                    id="cohort"
                    defaultValue=""
                    className="w-full px-4 py-3 bg-slate-50 ring-1 ring-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2364748B%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%2F%3E%3C%2Fsvg%3E')] bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10"
                  >
                    <option value="" disabled>
                      Choose a cohort
                    </option>
                    {cohorts.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Enrolment Date */}
                <div>
                  <label
                    htmlFor="enrol-date"
                    className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-2"
                  >
                    Enrolment Date
                  </label>
                  <div className="relative">
                    <input
                      id="enrol-date"
                      type="date"
                      className="w-full px-4 py-3 bg-slate-50 ring-1 ring-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* ── Footer actions ─────────────────────── */}
            <div className="px-8 py-5 bg-slate-50/50 border-t border-slate-100 flex items-center justify-end gap-3">
              <button
                type="button"
                className="px-5 py-2.5 text-sm font-medium text-slate-700 ring-1 ring-slate-200 bg-white rounded-lg hover:bg-slate-50 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-lg shadow-indigo-200 transition"
              >
                <UserPlus size={16} />
                Create Student
              </button>
            </div>
          </form>
        </div>

        {/* ── Right column ────────────────────────────────────── */}
        <aside className="space-y-5 xl:pt-32">
          {/* Toast (success) */}
          {showSuccess && (
            <div className="flex items-start gap-3 p-4 bg-emerald-50 ring-1 ring-emerald-200 rounded-xl shadow-sm">
              <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                <CheckCircle2 size={18} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-emerald-900">
                  Student created successfully!
                </p>
                <p className="text-xs text-emerald-700 mt-0.5">Ada Okafor can now log in.</p>
              </div>
              <button
                onClick={() => setShowSuccess(false)}
                className="text-emerald-700 hover:text-emerald-900 transition"
                aria-label="Dismiss"
              >
                <X size={16} />
              </button>
            </div>
          )}

          {/* Registration stats */}
          <div className="bg-white p-6 rounded-2xl ring-1 ring-slate-200 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 mb-4">Registration Stats</h3>

            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-600">Capacity Filled</span>
              <span className="text-sm font-bold text-slate-900">84%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full w-[84%] bg-indigo-500 rounded-full" />
            </div>

            <div className="flex items-center justify-between mt-4 text-[10px] uppercase tracking-wider font-bold text-slate-500">
              <span>420 Registered</span>
              <span>500 Total Seats</span>
            </div>
          </div>

          {/* Help card */}
          <div className="relative overflow-hidden bg-indigo-700 text-white p-6 rounded-2xl shadow-lg">
            <h3 className="text-base font-bold mb-2">Need help?</h3>
            <p className="text-sm text-indigo-100 leading-relaxed mb-4 max-w-xs">
              Read our documentation on managing student records and cohort transfers.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-1.5 text-sm font-semibold hover:gap-2.5 transition-all"
            >
              View Guide
              <ChevronRight size={16} />
            </a>

            {/* Decorative book icon */}
            <BookOpen
              className="absolute -bottom-3 -right-3 text-white/15"
              size={110}
              strokeWidth={1}
            />
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Page;

'use client';

import { createCohort, getCohorts } from '@/lib/api/cohort';
import { Cohort } from '@/types';
import { isAxiosError } from 'axios';
import { Layers, Plus, TrendingUp, Users, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const insights = [
  {
    label: 'Average Attendance',
    value: '89%',
    progress: 89,
    icon: TrendingUp,
    showBar: true,
  },
  {
    label: 'Active Students',
    value: '124',
    sub: '+12 this week',
    icon: Users,
    valueColor: 'text-slate-900',
  },
  {
    label: 'Upcoming Sessions',
    value: '08',
    sub: 'In next 7 days',
    icon: Layers,
    valueColor: 'text-slate-900',
  },
];

const instructors = ['Marcus Thane', 'Sarah Jenkins', 'Daniel Adeyemi', 'Olivia Brooks'];

// ─── Toggle component ──────────────────────────────────────────────────

const Toggle = ({ on, onChange }: { on: boolean; onChange: (next: boolean) => void }) => (
  <button
    type="button"
    role="switch"
    aria-checked={on}
    onClick={() => onChange(!on)}
    className={`relative inline-flex w-11 h-6 rounded-full transition ${
      on ? 'bg-indigo-600' : 'bg-slate-200'
    }`}
  >
    <span
      className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
        on ? 'translate-x-5.5' : 'translate-x-0.5'
      }`}
    />
  </button>
);

type CohortForm = {
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  instructor: string;
};
const emptyForm: CohortForm = {
  name: '',
  description: '',
  startDate: '',
  endDate: '',
  instructor: '',
};

const Page = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [autoAttendance, setAutoAttendance] = useState(true);
  const [publicReg, setPublicReg] = useState(false);
  const [cohort, setCohort] = useState<Cohort[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<CohortForm>(emptyForm);

  useEffect(() => {
    const fetchCohorts = async () => {
      setError(null);
      setLoading(true);

      try {
        const data = await getCohorts();
        setCohort(data);
      } catch (err) {
        setError(isAxiosError(err) ? err.message : 'Cannot Create a new Cohort');
      } finally {
        setLoading(false);
      }
    };

    void fetchCohorts();
  }, []);

  const cohortChange =
    (field: keyof CohortForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const cohortSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    if (!form.name.trim()) {
      setSubmitError('Cohort name is required');
      return;
    }
    if (!form.startDate || !form.endDate) {
      setSubmitError('Start and end dates are required');
      return;
    }
    if (new Date(form.endDate) <= new Date(form.startDate)) {
      setSubmitError('End date must be after start date');
      return;
    }
    if (!form.instructor) {
      setSubmitError('Please select an instructor');
      return;
    }

    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      startDate: form.startDate,
      endDate: form.endDate,
      instructor: form.instructor,
      autoAttendance,
      publicReg,
    };

    setSubmitting(true);
    try {
      const newCohort = await createCohort(payload);
      setCohort((prev) => [newCohort, ...prev]);
      setForm(emptyForm);
      setAutoAttendance(true);
      setPublicReg(false);
      setDrawerOpen(false);
    } catch (err) {
      setSubmitError(isAxiosError(err) ? err.message : 'Failed to create cohort');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-50">
      {/* ── Page content ─────────────────────────────────────── */}
      <div className="px-8 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Cohorts</h1>
          <p className="text-sm text-slate-500 mt-1.5">
            Manage and track all active and historical student groups.
          </p>
        </div>

        {loading && <p className="text-sm text-slate-500 mb-4">Loading cohort....</p>}
        {error && (
          <p className="text-sm text-rose-600 mb-4 px-4 py-3 bg-rose-50 ring-1 ring-rose-200 rounded-lg">
            {error}
          </p>
        )}

        {/* Cohort cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {/* Create new cohort card */}
          <button
            onClick={() => setDrawerOpen(true)}
            className="group flex flex-col items-center justify-center gap-3 min-h-64 p-6 bg-white/40 border-2 border-dashed border-slate-300 rounded-2xl hover:border-indigo-400 hover:bg-indigo-50/40 transition"
          >
            <div className="w-12 h-12 rounded-full bg-slate-100 group-hover:bg-indigo-100 flex items-center justify-center transition">
              <Plus size={20} className="text-slate-500 group-hover:text-indigo-600 transition" />
            </div>
            <p className="text-base font-bold text-slate-700 group-hover:text-indigo-700 transition">
              Create New Cohort
            </p>
            <p className="text-xs text-slate-500 text-center max-w-xs">
              Define a new student group, instructor, and schedule.
            </p>
          </button>

          {/* Existing cohort cards */}
          {cohort.map((c) => (
            <div
              key={c.id}
              className="bg-white rounded-2xl p-6 ring-1 ring-slate-200 shadow-sm flex flex-col"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-indigo-100 flex items-center justify-center">
                  <Layers size={20} className="text-indigo-600" />
                </div>
                <div className="flex gap-3 items-center ">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700">
                    {c.startDate}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700">
                    {c.endDate}
                  </span>
                </div>
              </div>

              <h3 className="text-lg font-bold text-slate-900">{c.name}</h3>
              <p className="text-xs text-slate-500 mt-1">{c.description}</p>

              <div className="grid grid-cols-2 gap-3 my-5">
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                    {/* {c.studentsLabel} */}
                  </p>
                  {/* <p className="text-lg font-bold text-slate-900 mt-0.5">{c.}</p> */}
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                    {/* {c.attendanceLabel} */}
                  </p>
                  {/* <p className="text-lg font-bold text-emerald-600 mt-0.5">{c.attendance}</p> */}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 mt-auto border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-linear-to-br from-slate-700 to-slate-900 flex items-center justify-center text-[10px] font-bold text-white">
                    {/* {c.initials} */}
                  </div>
                  <span className="text-sm text-slate-700">{c.instructor}</span>
                </div>
                <a href="#" className="text-sm font-medium text-indigo-600 hover:underline">
                  Details
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Cohort Insights */}
        <h2 className="text-xl font-bold text-slate-900 mb-4">Cohort Insights</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {insights.map((i) => (
            <div key={i.label} className="bg-white rounded-2xl p-6 ring-1 ring-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-slate-600">{i.label}</p>
                <i.icon size={18} className="text-slate-400" />
              </div>
              <p
                className={`text-3xl font-bold ${i.showBar ? 'text-indigo-600' : 'text-slate-900'}`}
              >
                {i.value}
              </p>
              {i.showBar && (
                <div className="mt-3 w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-600 rounded-full"
                    style={{ width: `${i.progress}%` }}
                  />
                </div>
              )}
              {i.sub && <p className="text-xs text-emerald-600 font-medium mt-2">{i.sub}</p>}
            </div>
          ))}
        </div>
      </div>

      {/* ── Backdrop ─────────────────────────────────────────── */}
      {drawerOpen && (
        <div
          onClick={() => setDrawerOpen(false)}
          className="fixed inset-0 bg-slate-900/40 z-40 transition-opacity"
        />
      )}

      {/* ── Drawer ───────────────────────────────────────────── */}
      <aside
        className={`fixed top-0 right-0 h-screen w-full max-w-md bg-white shadow-2xl z-50 flex flex-col transition-transform duration-300 ${
          drawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-labelledby="drawer-title"
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-slate-100">
          <h2 id="drawer-title" className="text-2xl font-bold tracking-tight text-slate-900">
            New Cohort
          </h2>
          <button
            onClick={() => setDrawerOpen(false)}
            aria-label="Close"
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-md transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Drawer body (scrollable) */}
        <form onSubmit={cohortSubmit} className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
            {submitError && (
              <div className="px-4 py-3 bg-rose-50 ring-1 ring-rose-200 text-rose-700 text-sm rounded-lg">
                {submitError}
              </div>
            )}
            {/* Cohort name */}
            <div>
              <label
                htmlFor="cohort-name"
                className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-2"
              >
                Cohort Name
              </label>
              <input
                id="cohort-name"
                value={form.name}
                type="text"
                onChange={cohortChange('name')}
                placeholder="e.g. Fullstack Web Dev"
                className="w-full px-4 py-3 bg-slate-50 ring-1 ring-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
              />
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="description"
                className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-2"
              >
                Description
              </label>
              <textarea
                value={form.description}
                onChange={cohortChange('description')}
                id="description"
                rows={4}
                placeholder="Brief summary of the curriculum…"
                className="w-full px-4 py-3 bg-slate-50 ring-1 ring-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition resize-none"
              />
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="start-date"
                  className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-2"
                >
                  Start Date
                </label>
                <input
                  value={form.startDate}
                  onChange={cohortChange('startDate')}
                  id="start-date"
                  type="date"
                  className="w-full px-4 py-3 bg-slate-50 ring-1 ring-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
                />
              </div>
              <div>
                <label
                  htmlFor="end-date"
                  className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-2"
                >
                  End Date
                </label>
                <input
                  value={form.endDate}
                  onChange={cohortChange('endDate')}
                  id="end-date"
                  type="date"
                  className="w-full px-4 py-3 bg-slate-50 ring-1 ring-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
                />
              </div>
            </div>

            {/* Instructor */}
            <div>
              <label
                htmlFor="instructor"
                className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-2"
              >
                Primary Instructor
              </label>
              <select
                value={form.instructor}
                onChange={cohortChange('instructor')}
                id="instructor"
                className="w-full px-4 py-3 bg-slate-50 ring-1 ring-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2364748B%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%2F%3E%3C%2Fsvg%3E')] bg-size[14px] bg-position-[right_1rem_center] bg-no-repeat pr-10"
              >
                <option value="" disabled>
                  Select Instructor
                </option>
                {instructors.map((i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </select>
            </div>

            {/* Enrollment Settings */}
            <div className="pt-2">
              <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-4">
                Enrollment Settings
              </h3>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-700">Auto-attendance tracking</span>
                  <Toggle on={autoAttendance} onChange={setAutoAttendance} />
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-700">Public registration</span>
                  <Toggle on={publicReg} onChange={setPublicReg} />
                </div>
              </div>
            </div>
          </div>

          {/* Drawer footer */}
          <div className="px-8 py-5 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="px-5 py-2.5 text-sm font-medium text-slate-700 ring-1 ring-slate-200 bg-white rounded-lg hover:bg-slate-50 transition"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={submitting}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-lg shadow-indigo-200 transition"
            >
              {submitting ? 'Creating…' : 'Create Cohort'}
            </button>
          </div>
        </form>
      </aside>
    </div>
  );
};

export default Page;

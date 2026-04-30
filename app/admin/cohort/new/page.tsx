'use client';

import { ArrowLeft, GraduationCap } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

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

// ─── Page ──────────────────────────────────────────────────────────────

export default function NewCohortPage() {
  const router = useRouter();
  const [autoAttendance, setAutoAttendance] = useState(true);
  const [publicReg, setPublicReg] = useState(false);

  const handleCancel = () => router.push('/admin/cohorts');

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: POST form data to your API, then redirect on success
    router.push('/admin/cohorts');
  };

  return (
    <div className="min-h-screen bg-slate-50 px-8 py-8">
      <div className="max-w-2xl mx-auto">
        {/* Back link */}
        <button
          onClick={handleCancel}
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 transition mb-4"
        >
          <ArrowLeft size={16} />
          Back to Cohorts
        </button>

        {/* Heading */}
        <div className="flex items-center gap-3 mb-2">
          <div className="w-11 h-11 rounded-xl bg-indigo-100 flex items-center justify-center">
            <GraduationCap size={22} className="text-indigo-600" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">New Cohort</h1>
        </div>
        <p className="text-sm text-slate-500 mb-6">
          Define a new student group, instructor, and schedule.
        </p>

        {/* Form card */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl ring-1 ring-slate-200 shadow-sm overflow-hidden"
        >
          <div className="p-8 space-y-6">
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
                type="text"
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
                id="description"
                rows={4}
                placeholder="Brief summary of the curriculum…"
                className="w-full px-4 py-3 bg-slate-50 ring-1 ring-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition resize-none"
              />
            </div>

            {/* Dates */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="start-date"
                  className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-2"
                >
                  Start Date
                </label>
                <input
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
                id="instructor"
                defaultValue=""
                className="w-full px-4 py-3 bg-slate-50 ring-1 ring-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2364748B%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%2F%3E%3C%2Fsvg%3E')] bg-size[14px] bg-position[right_1rem_center] bg-no-repeat pr-10"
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
                  <div>
                    <p className="text-sm font-medium text-slate-900">Auto-attendance tracking</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Automatically mark students based on check-in events
                    </p>
                  </div>
                  <Toggle on={autoAttendance} onChange={setAutoAttendance} />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-900">Public registration</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Allow students to enroll themselves
                    </p>
                  </div>
                  <Toggle on={publicReg} onChange={setPublicReg} />
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-8 py-5 bg-slate-50/50 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={handleCancel}
              className="px-5 py-2.5 text-sm font-medium text-slate-700 ring-1 ring-slate-200 bg-white rounded-lg hover:bg-slate-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-lg shadow-indigo-200 transition"
            >
              Create Cohort
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

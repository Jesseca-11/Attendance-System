import React from 'react';
import { Calendar, CheckCircle2, Info, MapPin, QrCode } from 'lucide-react';

const Page = () => {
  return (
    <div className="relative min-h-screen bg-slate-50 overflow-hidden flex items-start justify-center px-6 py-16">
      {/* Decorative graduation-cap watermark, bottom-right */}
      <svg
        className="absolute -bottom-12 -right-16 text-slate-200/70 pointer-events-none"
        width="420"
        height="420"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.6"
      >
        <path d="M12 3 L2 8 L12 13 L22 8 Z" />
        <path d="M6 10.5 V15.5 C6 16.5 8.7 18 12 18 C15.3 18 18 16.5 18 15.5 V10.5" />
        <path d="M22 8 V14" />
      </svg>

      <div className="relative w-full max-w-md">
        {/* Main check-in card */}
        <div className="bg-white rounded-2xl ring-1 ring-slate-200 shadow-sm overflow-hidden">
          {/* Date + status header */}
          <div className="text-center pt-8 pb-6 border-b border-slate-100">
            <div className="flex items-center justify-center gap-2 text-slate-900 font-semibold">
              <Calendar size={18} className="text-indigo-600" />
              <span>Monday, 27 April 2026</span>
            </div>

            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-full text-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              Class is in session
            </div>
          </div>

          {/* QR icon with halo */}
          <div className="flex flex-col items-center px-8 pt-10">
            <div className="relative">
              {/* Concentric rings */}
              <div className="absolute inset-0 -m-4 rounded-full bg-indigo-100/60 animate-pulse" />
              <div className="absolute inset-0 -m-8 rounded-full bg-indigo-100/30" />
              {/* Solid circle */}
              <div className="relative w-24 h-24 rounded-full bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-200">
                <QrCode size={44} className="text-white" strokeWidth={2} />
              </div>
            </div>

            {/* Heading */}
            <h2 className="mt-8 text-2xl font-bold text-slate-900 text-center">
              You haven&apos;t checked in yet
            </h2>

            <p className="mt-3 text-sm text-slate-500 text-center leading-relaxed max-w-xs">
              The check-in window for{' '}
              <span className="font-semibold text-slate-700">Advanced Mathematics</span> started at
              09:00 AM. Please mark your presence now.
            </p>

            {/* CTA button */}
            <button className="mt-6 w-full flex items-center justify-center gap-3 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-indigo-200 transition active:scale-[0.99]">
              <CheckCircle2 size={20} />
              Check In Now
            </button>

            {/* Window info pill */}
            <div className="mt-4 w-full flex items-center justify-between px-4 py-3 bg-slate-50 rounded-xl ring-1 ring-slate-200">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Info size={16} className="text-slate-400" />
                <span>Checking window:</span>
              </div>
              <span className="text-sm font-bold text-slate-900 tabular-nums">09:00 — 09:15</span>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 px-6 py-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <div className="flex items-center gap-1.5">
              <MapPin size={14} className="text-indigo-600" />
              <span>Verified Campus Wi-Fi Required</span>
            </div>
            <span className="tracking-wide">v 2.4.1</span>
          </div>
        </div>

        {/* Help text below card */}
        <p className="mt-8 text-center text-sm text-slate-500 leading-relaxed px-4">
          Facing issues? Contact the{' '}
          <a href="#" className="text-indigo-600 font-medium hover:underline underline-offset-2">
            Academic Office
          </a>{' '}
          or use the help button at the top.
        </p>
      </div>
    </div>
  );
};

export default Page;

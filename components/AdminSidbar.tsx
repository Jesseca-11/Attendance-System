'use client';

import {
  Calendar,
  CheckSquare,
  History,
  LayoutDashboard,
  LogOut,
  QrCode,
  Settings,
} from 'lucide-react';
import Link from 'next/link';
import React, { useState } from 'react';

const AdminSidebar = () => {
  const [active, setActive] = useState<
    'dashboard' | 'cohort' | 'students' | 'checkIn' | 'attendance' | 'history' | 'settings'
  >('dashboard');

  const itemClass = (key: typeof active) =>
    `flex items-center gap-4 text-sm px-3 py-2.5 rounded-lg transition ${
      active === key
        ? 'bg-indigo-600 text-white shadow-lg'
        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
    }`;

  return (
    <div className="flex flex-col justify-between p-3 md:p-6 bg-[#0F172A] max-60 md:max-70 min-h-screen">
      <div className="flex flex-col gap-5 ">
        <div className="">
          <h2 className="text-white text-lg">Academy Portal</h2>
          <p className="text-sm text-mist-600">Attendance System</p>
        </div>
        <div className=" gap-4 flex justify-center w-full rounded-lg border-2  border-blue-200/10  shadow-lg  p-2 bg-[#6366F1]/5 ">
          <div className="left-1 p-4 rounded-full bg-[#6366F1] w-2 h-2 text-sm flex justify-center items-center text-[#F8FAFC] ">
            AO
          </div>
          <div className="min-w-0 ps-4 ">
            <h2 className="text-[#F8FAFC] text-xs md:text-sm font-bold ">Ada Okafor</h2>
            <p className="text-mist-600 uppercase text-xs font-bold ">
              Student .<span>Cohort 3</span>{' '}
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-5 py-4">
          <Link href={'/admin/dashboard'} onClick={() => setActive('dashboard')}>
            <div className={itemClass('dashboard')}>
              <LayoutDashboard size={20} />
              <p>Dashboard</p>
            </div>
          </Link>

          <Link href={'/admin/attendance'} onClick={() => setActive('attendance')}>
            <div className={itemClass('attendance')}>
              <Calendar size={20} />
              <p className="">Attendance</p>
            </div>
          </Link>

          <Link href={'/admin/students/new'} onClick={() => setActive('students')}>
            <div className={itemClass('students')}>
              <Calendar size={20} />
              <p className="">Students</p>
            </div>
          </Link>

          <Link href={'/admin/cohort'} onClick={() => setActive('cohort')}>
            <div className={itemClass('cohort')}>
              <Calendar size={20} />
              <p className="">Cohort</p>
            </div>
          </Link>

          <Link href={'/admin/check-in'} onClick={() => setActive('checkIn')}>
            <div className={itemClass('checkIn')}>
              <QrCode size={20} />
              <p>Check In</p>
            </div>
          </Link>

          <Link href={'/admin/history'} onClick={() => setActive('history')}>
            <div className={itemClass('history')}>
              <History size={20} />
              <p className="">History</p>
            </div>
          </Link>

          <Link href={'/admin/settings'} onClick={() => setActive('settings')}>
            <div className={itemClass('settings')}>
              <Settings size={20} />
              <p className="">Settings</p>
            </div>
          </Link>
        </div>
      </div>

      <div className="flex gap-4 text-mist-400 text-sm ">
        <LogOut size={20} />
        Sign Out
      </div>
    </div>
  );
};

export default AdminSidebar;

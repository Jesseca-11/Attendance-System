'use client';

import { client } from '@/lib/api/client';
import { setUser } from '@/lib/auth';
import { User } from '@/types';
import axios, { isAxiosError } from 'axios';
import { Eye, EyeOff, GraduationCap } from 'lucide-react';
import { useRouter } from 'next/navigation';

import React, { useState } from 'react';

const Page = () => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [role, setRole] = useState<'admin' | 'student'>('student');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  const loginSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await client.get<User[]>(`/users`, {
        params: { email: email, password: password },
      });
      const user = res.data[0];

      if (!user) {
        throw new Error('Invalid Email or Password');
      }
      if (user.role !== role) {
        throw new Error(`This account is not a ${role} account`);
      }
      setUser(user);
      if (user.role === 'admin') {
        router.push('/admin/dashboard');
      } else {
        router.push('/student/dashboard');
      }
    } catch (err) {
      setError(
        isAxiosError(err) ? err.message : err instanceof Error ? err.message : 'Cannot fetch URL',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2  w-full min-h-screen  ">
      <div className="flex flex-col justify-between bg-[#0F172A] p-10  ">
        <div className="text-gray-400">
          <h4>ACADEMY</h4>
        </div>
        <div className="flex flex-col gap-7 ">
          <h2 className="flex flex-col text-[#F8FAFC] w-[55%] text-4xl ">
            Track attendance. <span>Stay accountable.</span>{' '}
          </h2>
          <div className="flex flex-col text-gray-400 gap-6">
            <div className="flex gap-5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="24px"
                viewBox="0 -960 960 960"
                width="24px"
                fill="#6366F1"
              >
                <path d="m424-296 282-282-56-56-226 226-114-114-56 56 170 170Zm56 216q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z" />
              </svg>
              <p className="">Check in with one tap</p>
            </div>
            <div className=" flex gap-5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="24px"
                viewBox="0 -960 960 960"
                width="24px"
                fill="#6366F1"
              >
                <path d="M640-160v-280h160v280H640Zm-240 0v-640h160v640H400Zm-240 0v-440h160v440H160Z" />
              </svg>
              <p className="">See your monthly progress</p>
            </div>
            <div className="flex gap-5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="24px"
                viewBox="0 -960 960 960"
                width="24px"
                fill="#6366F1"
              >
                <path d="m438-338 226-226-57-57-169 169-84-84-57 57 141 141Zm42 258q-139-35-229.5-159.5T160-516v-244l320-120 320 120v244q0 152-90.5 276.5T480-80Zm0-84q104-33 172-132t68-220v-189l-240-90-240 90v189q0 121 68 220t172 132Zm0-316Z" />
              </svg>
              <p className="">Role based access</p>
            </div>
          </div>
        </div>
        <div className="">
          <p className="text-[#6366F1]">Frontend Engineering. Cohort 3</p>
        </div>
      </div>

      <div className="flex flex-col justify-center items-center p-10 w-full text-white overflow-hidden  min-h-screen ">
        <div className="relative w-full max-w-100 ">
          <div className=" shadow-2xl p-10 rounded-2xl ">
            <div className="flex justify-center mb-6">
              <div className="w-12 h-12 bg-[#6366F1] rounded-xl flex items-center justify-center shadow-lg ">
                <GraduationCap className="w-7 h-7 text-[#F8FAFC] " />
              </div>
            </div>
            <div className="text-center mb-8">
              <h2 className="text-3xl tracking-tight text-slate-800 ">Welcome back</h2>
              <p className="text-sm text-slate-500">Sign in your academy account</p>
            </div>

            {/* form */}

            <form className="space-y-6" onSubmit={loginSubmit}>
              {error && <p data-testid="login-error">{error}</p>}
              <div className="">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium uppercase tracking-wide text-slate-600 mb-2 "
                >
                  Email address
                </label>
                <input
                  type="email"
                  data-testid="email-input"
                  value={email}
                  id="email"
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2  bg-stone-200 rounded-lg text-slate-900 placeholder:text-slate-400 outline-0 focus:ring-2 focus:ring-slate-200 "
                />
              </div>
              <div className="">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium uppercase tracking-wide text-slate-600 mb-2"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    data-testid="password-input"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    id="password"
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-2  bg-stone-200 rounded-lg text-slate-900 placeholder:text-slate-400 outline-0 "
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2 top-1 p-1.5 text-slate-500 "
                  >
                    {showPassword ? <EyeOff /> : <Eye />}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                data-testid="login-btn"
                className="w-full py-3 rounded-lg font-medium shadow-lg text-white transition bg-[#6366F1] cursor-pointer "
              >
                {loading ? 'Signing in...' : 'Sign in'}
              </button>
            </form>
            <p className="mt-6 text-center text-sm text-slate-500 ">
              Forgot your password?{' '}
              <a href="#" className="text-[#6366F1] font-medium hover:underline ">
                Contact your instructor
              </a>
            </p>
          </div>
          <div className="mt-6 flex p-1 rounded-xl shadow-lg bg-[#F8FAFC] text-slate-800 cursor-pointer ">
            <button
              type="button"
              onClick={() => setRole('student')}
              className={`flex-1 py-3 text-sm font-medium rounded-lg transition cursor-pointer relative  ${role === 'student' ? ' bg-[#6366F1] text-slate-600 shadow' : 'text-slate-800 '} `}
            >
              {' '}
              <span className="absolute rounded-full w-3 h-3 left-7 top-4 bg-slate-500 "></span>{' '}
              Student{' '}
            </button>
            <button
              type="button"
              onClick={() => setRole('admin')}
              className={`flex-1 py-3 text-sm font-medium rounded-lg transition cursor-pointer relative ${role === 'admin' ? ' bg-[#6366F1] text-slate-600 shadow' : 'text-slate-800 '} `}
            >
              <span className="absolute rounded-full w-3 h-3 left-7 top-4 bg-slate-500 "></span>
              Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;

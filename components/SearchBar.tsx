import { Bell, HelpCircle, PersonStanding, Presentation, Search, User } from 'lucide-react';
import React from 'react';

const SearchBar = () => {
  return (
    <div className="flex w-full py-2 px-6 items-center justify-between gap-6 border-b border-slate-200 bg-white  ">
      <div className="flex flex-1 items-center px-4 py-2 gap-3 rounded-lg bg-gray-200 md:max-w-2xl ">
        <Search size={18} className="text-slate-400" />
        <input
          type="text"
          className="flex-1 text-sm  outline-none bg-transparent placeholder:text-slate-500"
          placeholder="Search attendance records..."
        />
        <button className="p-2 text-slate-500 hover:text-slate-900 transition">
          <Bell size={20} />
        </button>
        <button className="p-2 text-slate-500 hover:text-slate-900 transition">
          <HelpCircle size={20} />
        </button>
      </div>

      <span className="text-sm font-medium text-slate-700">Ada Okafor</span>
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 relative rounded-full bg-linear-to-br from-indigo-400 to-violet-500" />
        <User className="absolute right-7.5 " />
      </div>
    </div>
  );
};

export default SearchBar;

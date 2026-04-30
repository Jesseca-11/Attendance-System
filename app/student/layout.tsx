import SearchBar from '@/components/SearchBar';
import StudentSidebar from '@/components/StudentSidebar';
import { Children, ReactNode } from 'react';

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <StudentSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <SearchBar />
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}

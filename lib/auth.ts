import type { User } from '@/types';
import { AUTH_KEY } from './constant';

export const getUser = (): User | null => {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(AUTH_KEY);
  console.log('raw val', raw);

  return raw ? (JSON.parse(raw) as User) : null;
};
export const setUser = (user: User): void => {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
};
export const clearUser = (): void => {
  localStorage.removeItem(AUTH_KEY);
};
export const requireRole = (role: 'student' | 'admin'): User | null => {
  const user = getUser();
  console.log('requireRole', user);
  if (!user || user.role !== role) return null;
  return user;
};

import { create } from 'zustand';

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'student' | 'admin';
}

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  notifications: Notification[];
  sidebarOpen: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
  toggleSidebar: () => void;
  markNotificationRead: (id: string) => void;
}

export const useStore = create<AppState>((set) => ({
  user: null,
  isAuthenticated: false,
  sidebarOpen: true,
  notifications: [
    { id: '1', title: 'New Course Available', message: 'Advanced React Patterns is now live!', time: '2 min ago', read: false },
    { id: '2', title: 'Assignment Due', message: 'JavaScript Fundamentals quiz due tomorrow', time: '1 hour ago', read: false },
    { id: '3', title: 'Certificate Ready', message: 'Your Python Mastery certificate is ready', time: '3 hours ago', read: true },
    { id: '4', title: 'Course Update', message: 'New lectures added to UI/UX Design', time: '1 day ago', read: true },
  ],
  login: (email) => set({
    isAuthenticated: true,
    user: { id: '1', name: 'Alex Johnson', email, avatar: '', role: 'student' },
  }),
  logout: () => set({ isAuthenticated: false, user: null }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  markNotificationRead: (id) => set((s) => ({
    notifications: s.notifications.map((n) => n.id === id ? { ...n, read: true } : n),
  })),
}));

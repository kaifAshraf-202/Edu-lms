import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, BookOpen, FileText, GraduationCap,
  CreditCard, Award, BarChart3, Users, Settings, ChevronLeft,
} from 'lucide-react';
import { useStore } from '@/store/useStore';

const studentLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/courses', label: 'Courses', icon: BookOpen },
  { to: '/materials', label: 'Materials', icon: FileText },
  { to: '/quiz', label: 'Quiz', icon: GraduationCap },
  { to: '/payment', label: 'Upgrade', icon: CreditCard },
  { to: '/certificate', label: 'Certificates', icon: Award },
];

const adminLinks = [
  { to: '/admin', label: 'Analytics', icon: BarChart3 },
  { to: '/admin/courses', label: 'Manage Courses', icon: BookOpen },
  { to: '/admin/students', label: 'Students', icon: Users },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export function DashboardSidebar() {
  const location = useLocation();
  const { sidebarOpen, toggleSidebar, user } = useStore();
  const links = user?.role === 'admin' ? adminLinks : studentLinks;

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarOpen ? 256 : 72 }}
      className="hidden md:flex flex-col fixed top-16 left-0 bottom-0 bg-card border-r z-40 overflow-hidden"
    >
      <div className="flex-1 py-4">
        <div className="space-y-1 px-3">
          {links.map((l) => {
            const active = location.pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  active
                    ? 'gradient-primary text-primary-foreground shadow-glow'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <l.icon className="w-5 h-5 shrink-0" />
                {sidebarOpen && <span>{l.label}</span>}
              </Link>
            );
          })}
        </div>
      </div>

      <button
        onClick={toggleSidebar}
        className="flex items-center justify-center p-3 border-t hover:bg-muted transition-colors"
      >
        <motion.div animate={{ rotate: sidebarOpen ? 0 : 180 }}>
          <ChevronLeft className="w-5 h-5 text-muted-foreground" />
        </motion.div>
      </button>
    </motion.aside>
  );
}

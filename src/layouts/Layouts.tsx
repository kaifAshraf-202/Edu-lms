import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { DashboardSidebar } from '@/components/DashboardSidebar';
import { useStore } from '@/store/useStore';

export function DashboardLayout() {
  const { sidebarOpen } = useStore();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <DashboardSidebar />
      <motion.main
        initial={false}
        animate={{ marginLeft: sidebarOpen ? 256 : 72 }}
        className="pt-16 min-h-screen transition-all hidden md:block"
      >
        <div className="p-6 lg:p-8">
          <Outlet />
        </div>
      </motion.main>
      {/* Mobile: no sidebar offset */}
      <main className="pt-16 md:hidden">
        <div className="p-4">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export function PublicLayout() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-16">
        <Outlet />
      </main>
    </div>
  );
}

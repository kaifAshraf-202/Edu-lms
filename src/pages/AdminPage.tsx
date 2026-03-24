import { motion } from 'framer-motion';
import { BarChart3, Users, BookOpen, TrendingUp, DollarSign, Eye } from 'lucide-react';
import { courses } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';

function AdminAnalytics() {
  const adminStats = [
    { label: 'Total Revenue', value: '$142,580', icon: DollarSign, change: '+12.5%', color: 'from-emerald-500 to-teal-600' },
    { label: 'Active Students', value: '12,450', icon: Users, change: '+8.2%', color: 'from-blue-500 to-indigo-600' },
    { label: 'Total Courses', value: '48', icon: BookOpen, change: '+3', color: 'from-pink-500 to-rose-600' },
    { label: 'Page Views', value: '284K', icon: Eye, change: '+15.3%', color: 'from-orange-500 to-amber-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {adminStats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-card rounded-xl border p-5">
            <div className="flex items-center justify-between">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${s.color} flex items-center justify-center`}>
                <s.icon className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xs font-medium text-accent">{s.change}</span>
            </div>
            <p className="text-2xl font-bold font-display mt-3">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Chart placeholder */}
      <div className="bg-card rounded-xl border p-6">
        <h3 className="font-semibold mb-4">Revenue Overview</h3>
        <div className="h-64 flex items-end gap-2">
          {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="flex-1 gradient-primary rounded-t-md opacity-80 hover:opacity-100 transition-opacity"
            />
          ))}
        </div>
        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
          {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function AdminPage() {
  const [tab, setTab] = useState<'analytics' | 'courses' | 'students'>('analytics');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold font-display">Admin Panel</h1>
        <p className="text-muted-foreground mt-1">Manage your platform.</p>
      </motion.div>

      <div className="flex gap-2 mt-6 border-b pb-2">
        {(['analytics', 'courses', 'students'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
              tab === t ? 'gradient-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {tab === 'analytics' && <AdminAnalytics />}
        {tab === 'courses' && (
          <div className="space-y-6">
            <div className="bg-card rounded-xl border p-6">
              <h3 className="font-semibold mb-4">Add New Course</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><Label>Course Title</Label><Input placeholder="Enter course title" className="mt-1.5" /></div>
                <div><Label>Instructor</Label><Input placeholder="Instructor name" className="mt-1.5" /></div>
                <div><Label>Price ($)</Label><Input type="number" placeholder="99.99" className="mt-1.5" /></div>
                <div><Label>Category</Label><Input placeholder="Development" className="mt-1.5" /></div>
                <div className="sm:col-span-2"><Label>Description</Label><Textarea placeholder="Course description..." className="mt-1.5" /></div>
              </div>
              <Button className="mt-4 gradient-primary text-primary-foreground border-0">Create Course</Button>
            </div>
            <div className="space-y-3">
              {courses.map((c) => (
                <div key={c.id} className="bg-card rounded-xl border p-4 flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-sm">{c.title}</h4>
                    <p className="text-xs text-muted-foreground">{c.instructor} • {c.students.toLocaleString()} students</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Edit</Button>
                    <Button variant="outline" size="sm" className="text-destructive">Delete</Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {tab === 'students' && (
          <div className="bg-card rounded-xl border overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="text-left p-4 text-xs font-medium text-muted-foreground">Student</th>
                  <th className="text-left p-4 text-xs font-medium text-muted-foreground">Enrolled</th>
                  <th className="text-left p-4 text-xs font-medium text-muted-foreground">Progress</th>
                  <th className="text-left p-4 text-xs font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'Alex Johnson', courses: 4, progress: 72, status: 'Active' },
                  { name: 'Sarah Chen', courses: 6, progress: 89, status: 'Active' },
                  { name: 'Marcus Rivera', courses: 2, progress: 45, status: 'Active' },
                  { name: 'Emma Thompson', courses: 3, progress: 91, status: 'Active' },
                  { name: 'David Kim', courses: 5, progress: 67, status: 'Inactive' },
                ].map((s, i) => (
                  <tr key={i} className="border-b last:border-0 hover:bg-muted/30">
                    <td className="p-4 text-sm font-medium">{s.name}</td>
                    <td className="p-4 text-sm text-muted-foreground">{s.courses} courses</td>
                    <td className="p-4 text-sm text-muted-foreground">{s.progress}%</td>
                    <td className="p-4">
                      <span className={`text-xs px-2 py-1 rounded-full ${s.status === 'Active' ? 'bg-accent/20 text-accent' : 'bg-muted text-muted-foreground'}`}>
                        {s.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

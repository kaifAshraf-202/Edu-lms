import { motion } from 'framer-motion';
import { BookOpen, Clock, Trophy, TrendingUp, BarChart3, Target } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { CourseCard } from '@/components/CourseCard';
import { courses } from '@/data/mockData';
import { useStore } from '@/store/useStore';

export default function Dashboard() {
  const { user } = useStore();
  const enrolled = courses.filter((c) => c.enrolled);

  const statsCards = [
    { label: 'Courses Enrolled', value: '4', icon: BookOpen, color: 'from-blue-500 to-indigo-600' },
    { label: 'Hours Watched', value: '127', icon: Clock, color: 'from-emerald-500 to-teal-600' },
    { label: 'Completion Rate', value: '72%', icon: Trophy, color: 'from-orange-500 to-amber-600' },
    { label: 'Current Streak', value: '14 days', icon: TrendingUp, color: 'from-pink-500 to-rose-600' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl sm:text-3xl font-bold font-display">
          Welcome back, {user?.name?.split(' ')[0] || 'Learner'} 👋
        </h1>
        <p className="text-muted-foreground mt-1">Continue where you left off.</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-xl border p-5 hover-lift"
          >
            <div className="flex items-center justify-between">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${s.color} flex items-center justify-center`}>
                <s.icon className="w-5 h-5 text-primary-foreground" />
              </div>
              <BarChart3 className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="mt-3">
              <p className="text-2xl font-bold font-display">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Continue Learning */}
      <div>
        <h2 className="text-lg font-bold mb-4">Continue Learning</h2>
        <div className="space-y-4">
          {enrolled.map((c) => (
            <motion.div key={c.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="bg-card rounded-xl border p-5 flex flex-col sm:flex-row gap-4 hover-lift">
              <div className={`w-full sm:w-48 h-28 rounded-lg bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center shrink-0`}>
                <BookOpen className="w-10 h-10 text-primary/50" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold truncate">{c.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{c.instructor}</p>
                <div className="mt-3 flex items-center gap-3">
                  <Progress value={c.progress} className="flex-1 h-2" />
                  <span className="text-sm font-medium text-primary">{c.progress}%</span>
                </div>
                <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Target className="w-3 h-3" />{c.lessons} lessons</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{c.duration}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Recommended */}
      <div>
        <h2 className="text-lg font-bold mb-4">Recommended for You</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.filter((c) => !c.enrolled).slice(0, 3).map((c) => (
            <CourseCard key={c.id} {...c} />
          ))}
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Save, BookOpen, Clock, Award, TrendingUp, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useStore } from '@/store/useStore';
import { courses } from '@/data/mockData';

const learningHistory = [
  { id: '1', course: 'Advanced React Patterns & Architecture', action: 'Completed Lesson: Hook Composition', date: '2024-01-20', type: 'lesson' },
  { id: '2', course: 'UI/UX Design Masterclass 2024', action: 'Scored 92% on Quiz: Color Theory', date: '2024-01-19', type: 'quiz' },
  { id: '3', course: 'Advanced React Patterns & Architecture', action: 'Completed Lesson: Building a Select Component', date: '2024-01-18', type: 'lesson' },
  { id: '4', course: 'UI/UX Design Masterclass 2024', action: 'Downloaded: Design System Guidelines', date: '2024-01-17', type: 'material' },
  { id: '5', course: 'Advanced React Patterns & Architecture', action: 'Earned Certificate: React Fundamentals', date: '2024-01-15', type: 'certificate' },
  { id: '6', course: 'UI/UX Design Masterclass 2024', action: 'Completed Lesson: Principles of Design', date: '2024-01-14', type: 'lesson' },
];

const badges = [
  { label: 'Fast Learner', color: 'bg-primary/10 text-primary' },
  { label: '7-Day Streak', color: 'bg-accent/10 text-accent-foreground' },
  { label: 'Quiz Master', color: 'bg-secondary/10 text-secondary-foreground' },
  { label: 'Early Adopter', color: 'bg-muted text-muted-foreground' },
];

export default function ProfilePage() {
  const { user } = useStore();
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [bio, setBio] = useState('Passionate full-stack developer focused on React and modern web technologies. Currently diving deep into advanced patterns and design systems.');
  const [name, setName] = useState(user?.name || 'Alex Johnson');
  const [email] = useState(user?.email || 'alex@example.com');
  const [saved, setSaved] = useState(false);

  const enrolledCourses = courses.filter((c) => c.enrolled);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setAvatarPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const typeIcon: Record<string, string> = { lesson: '📖', quiz: '✅', material: '📄', certificate: '🏆' };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="max-w-5xl mx-auto space-y-8">
      {/* Header Card */}
      <Card className="overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-primary/80 to-primary/30" />
        <CardContent className="relative pb-6 pt-0">
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 -mt-14">
            <label className="relative cursor-pointer group">
              <Avatar className="h-24 w-24 border-4 border-background shadow-lg">
                <AvatarImage src={avatarPreview || ''} />
                <AvatarFallback className="text-2xl font-bold bg-primary text-primary-foreground">
                  {name.split(' ').map((n) => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <span className="absolute inset-0 flex items-center justify-center rounded-full bg-foreground/40 opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="h-5 w-5 text-background" />
              </span>
              <input type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
            </label>
            <div className="text-center sm:text-left flex-1">
              <h1 className="text-2xl font-bold text-foreground">{name}</h1>
              <p className="text-muted-foreground text-sm">{email}</p>
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {badges.map((b) => (
                <Badge key={b.label} variant="outline" className={b.color}>{b.label}</Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: BookOpen, label: 'Enrolled', value: enrolledCourses.length },
          { icon: Clock, label: 'Hours Learned', value: 48 },
          { icon: Award, label: 'Certificates', value: 3 },
          { icon: TrendingUp, label: 'Avg Score', value: '91%' },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="flex items-center gap-3 p-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <s.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xl font-bold text-foreground">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="profile" className="space-y-4">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="courses">My Courses</TabsTrigger>
          <TabsTrigger value="history">Learning History</TabsTrigger>
        </TabsList>

        {/* Profile tab */}
        <TabsContent value="profile">
          <Card>
            <CardHeader><CardTitle className="text-lg">Edit Profile</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">Full Name</label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">Email</label>
                  <Input value={email} disabled />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-foreground">Bio</label>
                <Textarea rows={4} value={bio} onChange={(e) => setBio(e.target.value)} />
              </div>
              <Button onClick={handleSave} className="gap-2">
                <Save className="h-4 w-4" />
                {saved ? 'Saved!' : 'Save Changes'}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Courses tab */}
        <TabsContent value="courses">
          <div className="grid gap-4">
            {enrolledCourses.map((c) => (
              <Card key={c.id}>
                <CardContent className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground truncate">{c.title}</p>
                    <p className="text-sm text-muted-foreground">{c.instructor} · {c.lessons} lessons</p>
                  </div>
                  <div className="w-full sm:w-48 space-y-1">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Progress</span>
                      <span>{c.progress}%</span>
                    </div>
                    <Progress value={c.progress} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* History tab */}
        <TabsContent value="history">
          <Card>
            <CardContent className="p-4 space-y-0 divide-y divide-border">
              {learningHistory.map((h) => (
                <div key={h.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                  <span className="text-lg mt-0.5">{typeIcon[h.type]}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{h.action}</p>
                    <p className="text-xs text-muted-foreground">{h.course}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                    <Calendar className="h-3 w-3" />
                    {h.date}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}

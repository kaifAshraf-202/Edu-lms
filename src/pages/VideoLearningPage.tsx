import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, CheckCircle2, BookOpen, StickyNote, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { courses } from '@/data/mockData';

export default function VideoLearningPage() {
  const course = courses[0];
  const [activeLesson, setActiveLesson] = useState(0);
  const [activeSection, setActiveSection] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [notes, setNotes] = useState('');
  const [showNotes, setShowNotes] = useState(false);

  const currentLesson = course.curriculum[activeSection]?.lessons[activeLesson];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Video */}
        <div className="lg:col-span-2 space-y-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="aspect-video rounded-2xl bg-gradient-to-br from-foreground/5 to-foreground/10 relative overflow-hidden flex items-center justify-center"
          >
            <button
              onClick={() => setPlaying(!playing)}
              className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center shadow-glow hover:scale-110 transition-transform"
            >
              {playing ? <Pause className="w-8 h-8 text-primary-foreground" /> : <Play className="w-8 h-8 text-primary-foreground ml-1" />}
            </button>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-muted">
              <div className="h-full gradient-primary w-1/3 rounded-full" />
            </div>
          </motion.div>

          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">{currentLesson?.title}</h2>
              <p className="text-sm text-muted-foreground">{currentLesson?.duration}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setShowNotes(!showNotes)}>
                <StickyNote className="w-4 h-4 mr-1" /> Notes
              </Button>
              <Button size="sm" className="gradient-primary text-primary-foreground border-0">
                <CheckCircle2 className="w-4 h-4 mr-1" /> Mark Complete
              </Button>
            </div>
          </div>

          {showNotes && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="bg-card rounded-xl border p-4">
              <h3 className="font-semibold mb-2">Your Notes</h3>
              <Textarea placeholder="Take notes here..." rows={5} value={notes} onChange={(e) => setNotes(e.target.value)} />
            </motion.div>
          )}
        </div>

        {/* Sidebar lessons */}
        <div className="bg-card rounded-xl border overflow-hidden">
          <div className="p-4 border-b">
            <h3 className="font-semibold">Course Content</h3>
          </div>
          <div className="max-h-[600px] overflow-y-auto">
            {course.curriculum.map((section, si) => (
              <div key={si}>
                <div className="px-4 py-3 bg-muted/50 text-sm font-medium">{section.section}</div>
                {section.lessons.map((lesson, li) => (
                  <button
                    key={li}
                    onClick={() => { setActiveSection(si); setActiveLesson(li); }}
                    className={`w-full text-left px-4 py-3 flex items-center gap-3 hover:bg-muted/50 transition-colors text-sm ${
                      si === activeSection && li === activeLesson ? 'bg-primary/10 text-primary' : ''
                    }`}
                  >
                    {lesson.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                    ) : (
                      <Play className="w-4 h-4 text-muted-foreground shrink-0" />
                    )}
                    <span className="flex-1 truncate">{lesson.title}</span>
                    <span className="text-xs text-muted-foreground">{lesson.duration}</span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

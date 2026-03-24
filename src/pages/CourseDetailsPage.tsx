import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Clock, Users, BookOpen, Star, ChevronDown, CheckCircle2, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { courses } from '@/data/mockData';

export default function CourseDetailsPage() {
  const { id } = useParams();
  const course = courses.find((c) => c.id === id) || courses[0];

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <Badge variant="secondary" className="mb-4">{course.category}</Badge>
                <h1 className="text-3xl sm:text-4xl font-bold font-display">{course.title}</h1>
                <p className="mt-4 text-muted-foreground text-lg">{course.description}</p>
                <div className="flex flex-wrap items-center gap-4 mt-6">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{course.rating}</span>
                    <span className="text-sm text-muted-foreground">({course.reviews.toLocaleString()} reviews)</span>
                  </div>
                  <span className="text-muted-foreground">•</span>
                  <span className="flex items-center gap-1 text-sm text-muted-foreground"><Users className="w-4 h-4" />{course.students.toLocaleString()} students</span>
                  <span className="text-muted-foreground">•</span>
                  <span className="flex items-center gap-1 text-sm text-muted-foreground"><Clock className="w-4 h-4" />{course.duration}</span>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-primary-foreground">
                    {course.instructor[0]}
                  </div>
                  <span className="text-sm font-medium">Created by <span className="text-primary">{course.instructor}</span></span>
                </div>
              </motion.div>
            </div>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="relative">
              <div className="aspect-video rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center glass shadow-lg">
                <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center shadow-glow cursor-pointer hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 text-primary-foreground ml-1" />
                </div>
              </div>
              <div className="mt-4 bg-card rounded-xl border p-6">
                <div className="flex items-center gap-3">
                  <span className="text-3xl font-bold">${course.price}</span>
                  <span className="text-lg text-muted-foreground line-through">${course.originalPrice}</span>
                </div>
                <Link to={course.enrolled ? `/learn/${course.id}` : '/payment'}>
                  <Button className="w-full mt-4 gradient-primary text-primary-foreground border-0" size="lg">
                    {course.enrolled ? 'Continue Learning' : 'Enroll Now'}
                  </Button>
                </Link>
                <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2"><BookOpen className="w-4 h-4" />{course.lessons} lessons</p>
                  <p className="flex items-center gap-2"><Clock className="w-4 h-4" />{course.duration} total</p>
                  <p className="flex items-center gap-2"><Award className="w-4 h-4" />Certificate of completion</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Curriculum */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold font-display mb-6">Course Curriculum</h2>
        <Accordion type="multiple" defaultValue={['0']} className="space-y-3">
          {course.curriculum.map((section, i) => (
            <AccordionItem key={i} value={String(i)} className="bg-card rounded-xl border px-6 data-[state=open]:shadow-md transition-shadow">
              <AccordionTrigger className="hover:no-underline py-4">
                <div className="flex items-center gap-3">
                  <span className="font-semibold">{section.section}</span>
                  <Badge variant="secondary" className="text-xs">{section.lessons.length} lessons</Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2 pb-2">
                  {section.lessons.map((lesson, j) => (
                    <div key={j} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-3">
                        {lesson.completed ? (
                          <CheckCircle2 className="w-5 h-5 text-accent" />
                        ) : (
                          <Play className="w-5 h-5 text-muted-foreground" />
                        )}
                        <span className={`text-sm ${lesson.completed ? 'text-muted-foreground' : ''}`}>{lesson.title}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{lesson.duration}</span>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}

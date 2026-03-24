import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Clock, Users, BookOpen } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface CourseCardProps {
  id: string;
  title: string;
  instructor: string;
  rating: number;
  reviews: number;
  price: number;
  originalPrice: number;
  category: string;
  level: string;
  duration: string;
  students: number;
  lessons: number;
  progress?: number;
  enrolled?: boolean;
}

export function CourseCard({
  id, title, instructor, rating, reviews, price, originalPrice,
  category, level, duration, students, lessons, progress, enrolled,
}: CourseCardProps) {
  const discount = Math.round((1 - price / originalPrice) * 100);
  const colors: Record<string, string> = {
    Development: 'from-blue-500 to-indigo-600',
    Design: 'from-pink-500 to-rose-600',
    'Data Science': 'from-emerald-500 to-teal-600',
    Mobile: 'from-orange-500 to-amber-600',
    Cloud: 'from-cyan-500 to-blue-600',
    Business: 'from-violet-500 to-purple-600',
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="group"
    >
      <Link to={`/courses/${id}`}>
        <div className="bg-card rounded-xl border overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
          {/* Thumbnail placeholder */}
          <div className={`h-44 bg-gradient-to-br ${colors[category] || 'from-primary to-accent'} relative overflow-hidden`}>
            <div className="absolute inset-0 flex items-center justify-center">
              <BookOpen className="w-16 h-16 text-primary-foreground/30" />
            </div>
            <div className="absolute top-3 left-3">
              <Badge variant="secondary" className="bg-card/90 backdrop-blur-sm text-xs font-medium">
                {category}
              </Badge>
            </div>
            {discount > 0 && (
              <div className="absolute top-3 right-3">
                <Badge className="gradient-warm text-primary-foreground border-0 text-xs font-bold">
                  -{discount}%
                </Badge>
              </div>
            )}
            {enrolled && progress !== undefined && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-card/30">
                <div className="h-full gradient-accent" style={{ width: `${progress}%` }} />
              </div>
            )}
          </div>

          <div className="p-5">
            <h3 className="font-semibold text-sm leading-snug line-clamp-2 group-hover:text-primary transition-colors">
              {title}
            </h3>
            <p className="text-xs text-muted-foreground mt-2">{instructor}</p>

            <div className="flex items-center gap-1 mt-2">
              <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-semibold">{rating}</span>
              <span className="text-xs text-muted-foreground">({reviews.toLocaleString()})</span>
            </div>

            <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{duration}</span>
              <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{lessons}</span>
              <span className="flex items-center gap-1"><Users className="w-3 h-3" />{students.toLocaleString()}</span>
            </div>

            <div className="flex items-center justify-between mt-4 pt-3 border-t">
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold">${price}</span>
                <span className="text-sm text-muted-foreground line-through">${originalPrice}</span>
              </div>
              <Badge variant="outline" className="text-[10px]">{level}</Badge>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

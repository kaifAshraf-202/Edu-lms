import { motion } from 'framer-motion';
import { Award, Download, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CertificatePage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold font-display">Certificates</h1>
        <p className="text-muted-foreground mt-1">Your earned certificates of achievement.</p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {[
          { course: 'Advanced React Patterns', date: 'Jan 15, 2024', grade: 'A+' },
          { course: 'UI/UX Design Masterclass', date: 'Dec 20, 2023', grade: 'A' },
        ].map((cert, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-2xl border overflow-hidden hover-lift"
          >
            <div className="aspect-[16/10] bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10 relative flex items-center justify-center p-8">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mx-auto">
                  <Award className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="mt-4 text-lg font-bold font-display">Certificate of Completion</h3>
                <p className="text-sm text-muted-foreground mt-1">This is to certify that <strong>Alex Johnson</strong></p>
                <p className="text-sm text-muted-foreground">has successfully completed</p>
                <p className="text-base font-semibold text-primary mt-2">{cert.course}</p>
                <p className="text-xs text-muted-foreground mt-2">Grade: {cert.grade} • {cert.date}</p>
              </div>
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full gradient-accent flex items-center justify-center">
                <Award className="w-4 h-4 text-accent-foreground" />
              </div>
            </div>
            <div className="p-4 flex gap-2">
              <Button variant="outline" size="sm" className="flex-1"><Download className="w-4 h-4 mr-1" />Download</Button>
              <Button variant="outline" size="sm" className="flex-1"><Share2 className="w-4 h-4 mr-1" />Share</Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

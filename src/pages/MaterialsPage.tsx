import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, FileText, Download, Clock } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { studyMaterials } from '@/data/mockData';

export default function MaterialsPage() {
  const [search, setSearch] = useState('');
  const filtered = studyMaterials.filter((m) =>
    m.title.toLowerCase().includes(search.toLowerCase()) || m.course.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold font-display">Study Materials</h1>
        <p className="text-muted-foreground mt-1">Download notes and resources for your courses.</p>
      </motion.div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search materials..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <div className="space-y-3">
        {filtered.map((m, i) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-card rounded-xl border p-5 flex items-center gap-4 hover-lift"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <FileText className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm truncate">{m.title}</h3>
              <p className="text-xs text-muted-foreground mt-0.5">{m.course}</p>
              <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                <span>{m.type} • {m.size}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{m.date}</span>
              </div>
            </div>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-1" /> Download
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

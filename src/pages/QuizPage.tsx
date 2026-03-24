import { useState } from 'react';
import { motion } from 'framer-motion';
import { Timer, ChevronLeft, ChevronRight, CheckCircle2, XCircle, Trophy, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { quizQuestions } from '@/data/mockData';

export default function QuizPage() {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(quizQuestions.length).fill(null));
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300);

  const q = quizQuestions[current];
  const score = answers.reduce((acc, a, i) => acc + (a === quizQuestions[i].correct ? 1 : 0), 0);
  const pct = Math.round((score / quizQuestions.length) * 100);

  if (!started) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center mx-auto shadow-glow">
            <Trophy className="w-10 h-10 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold font-display mt-6">React Fundamentals Quiz</h1>
          <p className="text-muted-foreground mt-2">{quizQuestions.length} questions • 5 minutes • Multiple choice</p>
          <Button onClick={() => setStarted(true)} className="mt-8 gradient-primary text-primary-foreground border-0 px-8" size="lg">
            Start Quiz
          </Button>
        </motion.div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
          <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto ${pct >= 70 ? 'gradient-accent' : 'gradient-warm'}`}>
            <span className="text-3xl font-bold text-primary-foreground">{pct}%</span>
          </div>
          <h1 className="text-3xl font-bold font-display mt-6">{pct >= 70 ? 'Excellent!' : 'Keep Practicing!'}</h1>
          <p className="text-muted-foreground mt-2">You scored {score} out of {quizQuestions.length}</p>

          <div className="mt-8 space-y-3 text-left">
            {quizQuestions.map((q, i) => (
              <div key={q.id} className="bg-card rounded-xl border p-4 flex items-start gap-3">
                {answers[i] === q.correct ? (
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="text-sm font-medium">{q.question}</p>
                  <p className="text-xs text-muted-foreground mt-1">Correct: {q.options[q.correct]}</p>
                </div>
              </div>
            ))}
          </div>

          <Button onClick={() => { setStarted(false); setSubmitted(false); setCurrent(0); setAnswers(Array(quizQuestions.length).fill(null)); }} variant="outline" className="mt-8">
            <RotateCcw className="w-4 h-4 mr-2" /> Retry
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Timer className="w-4 h-4" />
          <span>{Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}</span>
        </div>
        <span className="text-sm font-medium">{current + 1} / {quizQuestions.length}</span>
      </div>
      <Progress value={((current + 1) / quizQuestions.length) * 100} className="h-2 mb-8" />

      <motion.div key={current} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-card rounded-2xl border p-8">
        <h2 className="text-xl font-bold">{q.question}</h2>
        <div className="mt-6 space-y-3">
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => { const a = [...answers]; a[current] = i; setAnswers(a); }}
              className={`w-full text-left p-4 rounded-xl border transition-all text-sm font-medium ${
                answers[current] === i
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'hover:bg-muted/50'
              }`}
            >
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full border mr-3 text-xs">
                {String.fromCharCode(65 + i)}
              </span>
              {opt}
            </button>
          ))}
        </div>
      </motion.div>

      <div className="flex items-center justify-between mt-6">
        <Button variant="outline" onClick={() => setCurrent(Math.max(0, current - 1))} disabled={current === 0}>
          <ChevronLeft className="w-4 h-4 mr-1" /> Previous
        </Button>
        {current === quizQuestions.length - 1 ? (
          <Button onClick={() => setSubmitted(true)} className="gradient-primary text-primary-foreground border-0">
            Submit Quiz
          </Button>
        ) : (
          <Button onClick={() => setCurrent(current + 1)}>
            Next <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        )}
      </div>
    </div>
  );
}

import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

interface PricingCardProps {
  name: string;
  price: number;
  period: string;
  features: string[];
  popular: boolean;
  color: 'primary' | 'secondary' | 'accent';
  delay?: number;
}

export function PricingCard({ name, price, period, features, popular, delay = 0 }: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={`relative rounded-2xl border p-8 ${
        popular
          ? 'gradient-primary text-primary-foreground shadow-glow scale-105 border-0'
          : 'bg-card hover-lift'
      }`}
    >
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-card text-foreground text-xs font-bold shadow-md">
          Most Popular
        </div>
      )}
      <h3 className={`text-lg font-bold ${popular ? '' : ''}`}>{name}</h3>
      <div className="mt-4 flex items-baseline gap-1">
        <span className="text-4xl font-extrabold font-display">${price}</span>
        <span className={`text-sm ${popular ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>/{period}</span>
      </div>
      <ul className="mt-6 space-y-3">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-sm">
            <Check className={`w-4 h-4 shrink-0 ${popular ? '' : 'text-primary'}`} />
            {f}
          </li>
        ))}
      </ul>
      <Button
        className={`w-full mt-8 ${
          popular
            ? 'bg-card text-foreground hover:bg-card/90'
            : 'gradient-primary text-primary-foreground border-0'
        }`}
      >
        Get Started
      </Button>
    </motion.div>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, CreditCard, Lock, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PricingCard } from '@/components/PricingCard';
import { pricingPlans } from '@/data/mockData';

export default function PaymentPage() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  if (success) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
          <div className="w-20 h-20 rounded-full gradient-accent flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10 text-accent-foreground" />
          </div>
          <h1 className="text-3xl font-bold font-display mt-6">Payment Successful!</h1>
          <p className="text-muted-foreground mt-2">Welcome to EduPro {selectedPlan}. Start learning now!</p>
          <Button className="mt-8 gradient-primary text-primary-foreground border-0" onClick={() => { setSuccess(false); setSelectedPlan(null); }}>
            Go to Dashboard
          </Button>
        </motion.div>
      </div>
    );
  }

  if (selectedPlan) {
    const plan = pricingPlans.find((p) => p.name === selectedPlan)!;
    return (
      <div className="max-w-lg mx-auto px-4 py-12">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold font-display">Checkout</h1>
          <p className="text-muted-foreground mt-1">Complete your {plan.name} subscription</p>

          <div className="bg-card rounded-xl border p-6 mt-6">
            <div className="flex justify-between items-center pb-4 border-b">
              <span className="font-medium">EduPro {plan.name}</span>
              <span className="text-xl font-bold">${plan.price}/mo</span>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setSuccess(true); }} className="mt-6 space-y-4">
              <div>
                <Label>Card Number</Label>
                <div className="relative mt-1.5">
                  <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input placeholder="4242 4242 4242 4242" className="pl-10" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><Label>Expiry</Label><Input placeholder="MM/YY" className="mt-1.5" /></div>
                <div><Label>CVC</Label><Input placeholder="123" className="mt-1.5" /></div>
              </div>
              <div><Label>Name on Card</Label><Input placeholder="Alex Johnson" className="mt-1.5" /></div>
              <Button type="submit" className="w-full gradient-primary text-primary-foreground border-0" size="lg">
                <Lock className="w-4 h-4 mr-2" /> Pay ${plan.price}
              </Button>
              <p className="text-xs text-center text-muted-foreground">Secured by Stripe. Cancel anytime.</p>
            </form>
          </div>
          <Button variant="ghost" className="mt-4" onClick={() => setSelectedPlan(null)}>← Back to plans</Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <h1 className="text-3xl font-bold font-display">Choose Your Plan</h1>
        <p className="text-muted-foreground mt-2">Invest in your future. Cancel anytime.</p>
      </motion.div>
      <div className="mt-12 grid md:grid-cols-3 gap-8 items-start">
        {pricingPlans.map((p, i) => (
          <div key={p.name} onClick={() => setSelectedPlan(p.name)} className="cursor-pointer">
            <PricingCard {...p} delay={i * 0.1} />
          </div>
        ))}
      </div>
    </div>
  );
}

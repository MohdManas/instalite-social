import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
import { LoginForm, SignupForm } from '@/components/AuthForms';
export function HomePage() {
  const [view, setView] = useState<'landing' | 'login' | 'signup'>('landing');
  const navigate = useNavigate();
  const handleLoginSuccess = () => {
    localStorage.setItem('aura_auth', 'true');
    navigate('/home');
  };
  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center bg-background overflow-hidden px-4">
      <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />
      <ThemeToggle />
      <div className="w-full max-w-md relative z-10 space-y-12">
        {view === 'landing' && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-8"
          >
            <div className="flex justify-center">
              <div className="w-20 h-20 rounded-3xl bg-gradient-brand flex items-center justify-center shadow-glow floating">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
            </div>
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-display font-bold tracking-tight">
                Aura<span className="text-brand-gradient">Feed</span>
              </h1>
              <p className="text-lg text-muted-foreground text-pretty max-w-xs mx-auto">
                Share your world in its most beautiful light. A social canvas for creators.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Button size="lg" className="btn-brand-primary h-12 text-lg" onClick={() => setView('signup')}>
                Join AuraFeed <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button variant="ghost" size="lg" className="h-12 text-muted-foreground" onClick={() => setView('login')}>
                Sign in to your account
              </Button>
            </div>
          </motion.div>
        )}
        {view === 'login' && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold">Welcome back</h2>
              <p className="text-muted-foreground">Sign in to continue sharing</p>
            </div>
            <LoginForm onSuccess={handleLoginSuccess} />
            <Button variant="link" className="w-full text-muted-foreground" onClick={() => setView('landing')}>
              Back to start
            </Button>
          </motion.div>
        )}
        {view === 'signup' && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold">Start your journey</h2>
              <p className="text-muted-foreground">Create a beautiful social presence</p>
            </div>
            <SignupForm onSuccess={handleLoginSuccess} />
            <Button variant="link" className="w-full text-muted-foreground" onClick={() => setView('landing')}>
              Back to start
            </Button>
          </motion.div>
        )}
      </div>
      <footer className="absolute bottom-8 text-sm text-muted-foreground">
        © 2024 AuraFeed • Minimalist Social Canvas
      </footer>
    </div>
  );
}
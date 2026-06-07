import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Search, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useIsMobile } from '@/hooks/use-mobile';
export function TopNavbar() {
  const isMobile = useIsMobile();
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-background/80 backdrop-blur-md border-b border-border/50 z-50 flex items-center justify-between px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-2">
        <Link to="/home" className="flex items-center gap-2 group">
          <div className="h-8 w-8 rounded-lg bg-gradient-brand flex items-center justify-center shadow-soft group-hover:scale-105 transition-transform">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight hidden sm:inline-block">AuraFeed</span>
        </Link>
      </div>
      <div className="flex items-center gap-2">
        {!isMobile && (
          <div className="mr-4">
             <Button variant="ghost" size="icon" className="rounded-full">
              <Search className="size-5 text-muted-foreground" />
            </Button>
          </div>
        )}
        <ThemeToggle className="static" />
        <Link to="/profile/me">
          <Button variant="ghost" size="icon" className="rounded-full">
            <User className="size-5" />
          </Button>
        </Link>
      </div>
    </nav>
  );
}
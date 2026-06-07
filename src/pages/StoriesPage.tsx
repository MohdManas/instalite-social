import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Loader2 } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { Story, User } from '@shared/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
export function StoriesPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const storyId = searchParams.get('id');
  const [isPaused, setIsPaused] = useState(false);
  const { data: storiesData, isLoading } = useQuery<{ items: Story[] }>({
    queryKey: ['stories'],
    queryFn: () => api<{ items: Story[] }>('/api/stories'),
  });
  const stories = storiesData?.items ?? [];
  const currentIndex = stories.findIndex(s => s.id === storyId) === -1 ? 0 : stories.findIndex(s => s.id === storyId);
  const currentStory = stories[currentIndex];
  const { data: author } = useQuery<User>({
    queryKey: ['user', currentStory?.userId],
    queryFn: () => api<User>(`/api/users/${currentStory?.userId}`),
    enabled: !!currentStory?.userId,
  });
  const next = useCallback(() => {
    if (currentIndex < stories.length - 1) {
      navigate(`/stories?id=${stories[currentIndex + 1].id}`);
    } else {
      navigate('/home');
    }
  }, [currentIndex, stories, navigate]);
  const prev = useCallback(() => {
    if (currentIndex > 0) {
      navigate(`/stories?id=${stories[currentIndex - 1].id}`);
    }
  }, [currentIndex, stories, navigate]);
  useEffect(() => {
    if (stories.length > 0 && !isLoading && !isPaused) {
      const timer = setTimeout(next, 5000);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, stories.length, isLoading, isPaused, next]);
  if (isLoading || !currentStory) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <Loader2 className="size-10 text-white animate-spin" />
      </div>
    );
  }
  return (
    <div 
      className="h-screen bg-black overflow-hidden relative flex items-center justify-center"
      onMouseDown={() => setIsPaused(true)}
      onMouseUp={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      <div 
        className="absolute inset-0 opacity-50 blur-3xl scale-110"
        style={{ backgroundImage: `url(${currentStory.imageUrl})`, backgroundSize: 'cover' }}
      />
      <div className="relative z-10 w-full max-w-lg h-full sm:h-[90vh] sm:rounded-3xl overflow-hidden shadow-glass flex flex-col">
        <div className="absolute top-0 left-0 right-0 p-4 z-20 space-y-4">
          <div className="flex gap-1 h-1">
            {stories.map((_, i) => (
              <div key={i} className="flex-1 bg-white/20 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-white"
                  initial={{ width: 0 }}
                  animate={{ 
                    width: i === currentIndex ? '100%' : i < currentIndex ? '100%' : '0%' 
                  }}
                  transition={{ 
                    duration: i === currentIndex ? (isPaused ? 0 : 5) : 0, 
                    ease: 'linear' 
                  }}
                />
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10 border border-white/20">
                <AvatarImage src={author?.avatarUrl} />
                <AvatarFallback>{author?.username?.[0]}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-white font-bold text-sm">{author?.username}</span>
                <span className="text-white/60 text-xs">Aura Story</span>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10" onClick={() => navigate('/home')}>
              <X className="size-6" />
            </Button>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center bg-black/40">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentStory.id}
              src={currentStory.imageUrl}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-h-full object-contain pointer-events-none"
            />
          </AnimatePresence>
        </div>
        <div className="absolute inset-y-0 left-0 w-24 z-20 cursor-pointer" onClick={prev} />
        <div className="absolute inset-y-0 right-0 w-24 z-20 cursor-pointer" onClick={next} />
        <div className="p-4 bg-gradient-to-t from-black/80 to-transparent flex gap-3 items-center">
          <input 
            type="text" 
            placeholder={`Reply to ${author?.username}...`}
            className="flex-1 bg-white/10 border border-white/20 rounded-full h-12 px-6 text-white text-sm focus:outline-none focus:ring-2 ring-brand-primary"
            onClick={(e) => e.stopPropagation()}
          />
          <Button size="icon" className="rounded-full bg-brand-primary text-white h-12 w-12" onClick={(e) => e.stopPropagation()}>
            <Send className="size-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Plus, Sparkles } from 'lucide-react';
import { api } from '@/lib/api-client';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuthStore } from '@/store/useAuthStore';
import { Story, User } from '@shared/types';
import { cn } from '@/lib/utils';
export function StoryBar() {
  const navigate = useNavigate();
  const user = useAuthStore(s => s.user);
  const { data: storiesData } = useQuery<{ items: Story[] }>({
    queryKey: ['stories'],
    queryFn: () => api<{ items: Story[] }>('/api/stories'),
  });
  const stories = storiesData?.items ?? [];
  return (
    <div className="flex items-center gap-4 overflow-x-auto pb-4 no-scrollbar">
      <div className="flex flex-col items-center gap-2 shrink-0">
        <div className="relative cursor-pointer group" onClick={() => navigate('/create')}>
          <Avatar className="h-16 w-16 border-2 border-background ring-2 ring-border transition-all group-hover:ring-brand-primary">
            <AvatarImage src={user?.avatarUrl} />
            <AvatarFallback>{user?.username?.[0]}</AvatarFallback>
          </Avatar>
          <div className="absolute bottom-0 right-0 h-5 w-5 bg-brand-primary rounded-full border-2 border-background flex items-center justify-center text-white">
            <Plus className="size-3" />
          </div>
        </div>
        <span className="text-[10px] font-medium text-muted-foreground">Your Aura</span>
      </div>
      {stories.map((story) => (
        <StoryCircle key={story.id} story={story} />
      ))}
    </div>
  );
}
function StoryCircle({ story }: { story: Story }) {
  const navigate = useNavigate();
  const { data: author } = useQuery<User>({
    queryKey: ['user', story.userId],
    queryFn: () => api<User>(`/api/users/${story.userId}`),
    enabled: !!story.userId,
  });
  return (
    <div 
      className="flex flex-col items-center gap-2 shrink-0 cursor-pointer group"
      onClick={() => navigate(`/stories?id=${story.id}`)}
    >
      <div className="p-[2px] rounded-full bg-gradient-brand animate-glow">
        <Avatar className="h-16 w-16 border-2 border-background">
          <AvatarImage src={author?.avatarUrl} />
          <AvatarFallback><Sparkles className="size-6 text-brand-primary" /></AvatarFallback>
        </Avatar>
      </div>
      <span className="text-[10px] font-medium max-w-[64px] truncate">{author?.username || '...'}</span>
    </div>
  );
}
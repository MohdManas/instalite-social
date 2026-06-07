import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Heart, MessageCircle, UserPlus, Sparkles } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { api } from '@/lib/api-client';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuthStore } from '@/store/useAuthStore';
import { AuraNotification, User, Post } from '@shared/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Link } from 'react-router-dom';
export function NotificationsPage() {
  const user = useAuthStore(s => s.user);
  const { data, isLoading } = useQuery<{ items: AuraNotification[] }>({
    queryKey: ['notifications', user?.id],
    queryFn: () => api<{ items: AuraNotification[] }>(`/api/notifications/${user?.id}`),
    enabled: !!user?.id,
  });
  const notifications = data?.items ?? [];
  return (
    <AppLayout container>
      <div className="max-w-2xl mx-auto space-y-8">
        <h1 className="text-3xl font-display font-bold tracking-tight">Activity</h1>
        <div className="space-y-1">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 p-4 animate-pulse">
                <div className="h-12 w-12 rounded-full bg-muted" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-1/3 bg-muted rounded" />
                  <div className="h-3 w-1/4 bg-muted rounded" />
                </div>
              </div>
            ))
          ) : notifications.length === 0 ? (
            <div className="text-center py-20 space-y-4">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
                <Sparkles className="size-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground">Your aura interactions will appear here.</p>
            </div>
          ) : (
            notifications.map((notif) => (
              <NotificationItem key={notif.id} notif={notif} />
            ))
          )}
        </div>
      </div>
    </AppLayout>
  );
}
function NotificationItem({ notif }: { notif: AuraNotification }) {
  const { data: sender } = useQuery<User>({
    queryKey: ['user', notif.senderId],
    queryFn: () => api<User>(`/api/users/${notif.senderId}`),
  });
  const { data: post } = useQuery<Post>({
    queryKey: ['post', notif.postId],
    queryFn: () => api<Post>(`/api/posts/${notif.postId}`),
    enabled: !!notif.postId,
  });
  const renderIcon = () => {
    switch (notif.type) {
      case 'like': return <Heart className="size-3 text-red-500 fill-current" />;
      case 'comment': return <MessageCircle className="size-3 text-blue-500 fill-current" />;
      case 'follow': return <UserPlus className="size-3 text-brand-primary fill-current" />;
    }
  };
  const renderText = () => {
    switch (notif.type) {
      case 'like': return 'liked your aura.';
      case 'comment': return 'commented on your post.';
      case 'follow': return 'started following you.';
    }
  };
  return (
    <div className="flex items-center justify-between p-4 hover:bg-accent/50 rounded-2xl transition-colors group">
      <div className="flex items-center gap-4">
        <div className="relative">
          <Avatar className="h-12 w-12 border border-border">
            <AvatarImage src={sender?.avatarUrl} />
            <AvatarFallback>{sender?.username?.[0]}</AvatarFallback>
          </Avatar>
          <div className="absolute -bottom-1 -right-1 h-5 w-5 bg-background rounded-full border border-border flex items-center justify-center shadow-soft">
            {renderIcon()}
          </div>
        </div>
        <div className="flex flex-col">
          <p className="text-sm">
            <Link to={`/profile/${sender?.id}`} className="font-bold hover:underline">{sender?.username}</Link>
            {' '}{renderText()}
          </p>
          <span className="text-xs text-muted-foreground">{formatDistanceToNow(notif.createdAt)} ago</span>
        </div>
      </div>
      {post && (
        <Link to={`/post/${post.id}`} className="h-12 w-12 rounded-lg overflow-hidden border border-border shrink-0 hover:opacity-80 transition-opacity">
          <img src={post.imageUrl} className="w-full h-full object-cover" alt="Post" />
        </Link>
      )}
    </div>
  );
}
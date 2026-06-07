import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Settings, Grid, Bookmark, Tag } from 'lucide-react';
import { api } from '@/lib/api-client';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PostThumbnail } from '@/components/profile/PostThumbnail';
import { Skeleton } from '@/components/ui/skeleton';
import { User, Post } from '@shared/types';
import { useAuthStore } from '@/store/useAuthStore';
import { toast } from 'sonner';
export function ProfilePage() {
  const { userId } = useParams<{ userId: string }>();
  const queryClient = useQueryClient();
  const currentUser = useAuthStore(s => s.user);
  const effectiveUserId = userId === 'me' ? currentUser?.id : userId;
  const { data: user, isLoading: isUserLoading } = useQuery<User>({
    queryKey: ['user', effectiveUserId],
    queryFn: () => api<User>(`/api/users/${effectiveUserId}`),
    enabled: !!effectiveUserId,
  });
  const { data: postsData } = useQuery<{ items: Post[] }>({
    queryKey: ['user-posts', effectiveUserId],
    queryFn: () => api<{ items: Post[] }>(`/api/users/${effectiveUserId}/posts`),
    enabled: !!effectiveUserId,
  });
  const followMutation = useMutation({
    mutationFn: () => api(`/api/users/${effectiveUserId}/follow`, {
      method: 'POST',
      body: JSON.stringify({ followerId: currentUser?.id }),
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user', effectiveUserId] });
      queryClient.invalidateQueries({ queryKey: ['user', currentUser?.id] });
      toast.success('Relationship updated');
    },
  });
  const isOwnProfile = currentUser?.id === effectiveUserId;
  const posts = postsData?.items ?? [];
  return (
    <AppLayout container>
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-16">
          {isUserLoading ? (
            <Skeleton className="w-24 h-24 md:w-40 md:h-40 rounded-full" />
          ) : (
            <Avatar className="w-24 h-24 md:w-40 md:h-40 border-4 border-background shadow-soft">
              <AvatarImage src={user?.avatarUrl} />
              <AvatarFallback>{user?.username?.[0]}</AvatarFallback>
            </Avatar>
          )}
          <div className="flex-1 space-y-6 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <h1 className="text-2xl font-bold">{user?.username}</h1>
              <div className="flex items-center justify-center gap-2">
                {isOwnProfile ? (
                  <Button variant="secondary" size="sm" className="rounded-full px-6">Edit Profile</Button>
                ) : (
                  <Button 
                    variant={user?.followingIds?.includes(currentUser?.id || '') ? "outline" : "brand-primary"} 
                    size="sm" 
                    className="rounded-full px-6"
                    onClick={() => followMutation.mutate()}
                  >
                    Follow
                  </Button>
                )}
                <Button variant="ghost" size="icon" className="rounded-full"><Settings /></Button>
              </div>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-8 text-sm sm:text-base">
              <div><span className="font-bold">{user?.postsCount}</span> posts</div>
              <div><span className="font-bold">{user?.followersCount}</span> followers</div>
              <div><span className="font-bold">{user?.followingCount}</span> following</div>
            </div>
            <p className="text-muted-foreground">{user?.bio}</p>
          </div>
        </div>
        <div className="border-t border-border pt-1">
          <div className="flex justify-center gap-12 -mt-[1px]">
            <button className="flex items-center gap-2 py-4 border-t-2 border-foreground text-sm font-bold uppercase"><Grid size={16} /> Posts</button>
            <button className="flex items-center gap-2 py-4 text-muted-foreground text-sm font-bold uppercase"><Bookmark size={16} /> Saved</button>
          </div>
          <div className="grid grid-cols-3 gap-1 md:gap-4 mt-6">
            {posts.map((post) => <PostThumbnail key={post.id} post={post} />)}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
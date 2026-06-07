import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Settings, Grid, Bookmark, Tag, Loader2 } from 'lucide-react';
import { api } from '@/lib/api-client';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PostThumbnail } from '@/components/profile/PostThumbnail';
import { Skeleton } from '@/components/ui/skeleton';
import { User, Post } from '@shared/types';
export function ProfilePage() {
  const { userId } = useParams<{ userId: string }>();
  // Handle 'me' alias logic - in a real app, this would use a session/auth store
  // For now, we fallback to the first mock user ID if 'me' is used
  const effectiveUserId = userId === 'me' ? 'u1' : userId;
  const { data: user, isLoading: isUserLoading } = useQuery<User>({
    queryKey: ['user', effectiveUserId],
    queryFn: () => api<User>(`/api/users/${effectiveUserId}`),
    enabled: !!effectiveUserId,
  });
  const { data: postsData, isLoading: isPostsLoading } = useQuery<{ items: Post[] }>({
    queryKey: ['user-posts', effectiveUserId],
    queryFn: () => api<{ items: Post[] }>(`/api/users/${effectiveUserId}/posts`),
    enabled: !!effectiveUserId,
  });
  const posts = postsData?.items ?? [];
  return (
    <AppLayout container>
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-16">
          {isUserLoading ? (
            <Skeleton className="w-24 h-24 md:w-40 md:h-40 rounded-full" />
          ) : (
            <Avatar className="w-24 h-24 md:w-40 md:h-40 border-4 border-background shadow-soft">
              <AvatarImage src={user?.avatarUrl} alt={user?.username} />
              <AvatarFallback>{user?.username?.[0]?.toUpperCase()}</AvatarFallback>
            </Avatar>
          )}
          <div className="flex-1 space-y-6 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              {isUserLoading ? (
                <Skeleton className="h-8 w-32 mx-auto md:mx-0" />
              ) : (
                <h1 className="text-2xl font-bold">{user?.username}</h1>
              )}
              <div className="flex items-center justify-center gap-2">
                <Button variant="secondary" size="sm" className="rounded-full px-6">Edit Profile</Button>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Settings className="size-5" />
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-8 text-sm sm:text-base">
              {isUserLoading ? (
                <>
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-16" />
                </>
              ) : (
                <>
                  <div><span className="font-bold">{user?.postsCount}</span> posts</div>
                  <div><span className="font-bold">{user?.followersCount}</span> followers</div>
                  <div><span className="font-bold">{user?.followingCount}</span> following</div>
                </>
              )}
            </div>
            <div className="space-y-1">
              {isUserLoading ? (
                <>
                  <Skeleton className="h-4 w-24 mx-auto md:mx-0" />
                  <Skeleton className="h-12 w-full max-w-sm mx-auto md:mx-0" />
                </>
              ) : (
                <>
                  <p className="font-semibold">{user?.username}</p>
                  <p className="text-muted-foreground whitespace-pre-wrap">{user?.bio}</p>
                </>
              )}
            </div>
          </div>
        </div>
        {/* Profile Tabs */}
        <div className="border-t border-border pt-1">
          <div className="flex justify-center gap-12 -mt-[1px]">
            <button className="flex items-center gap-2 py-4 border-t-2 border-foreground text-sm font-bold uppercase tracking-wider">
              <Grid className="size-4" /> Posts
            </button>
            <button className="flex items-center gap-2 py-4 text-muted-foreground text-sm font-bold uppercase tracking-wider">
              <Bookmark className="size-4" /> Saved
            </button>
            <button className="flex items-center gap-2 py-4 text-muted-foreground text-sm font-bold uppercase tracking-wider">
              <Tag className="size-4" /> Tagged
            </button>
          </div>
          {isPostsLoading ? (
            <div className="grid grid-cols-3 gap-1 md:gap-4 mt-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="aspect-square rounded-lg md:rounded-2xl" />
              ))}
            </div>
          ) : posts.length === 0 ? (
            <div className="py-20 text-center text-muted-foreground">
              No posts yet. Share your first aura!
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-1 md:gap-4 mt-6">
              {posts.map((post) => (
                <PostThumbnail key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
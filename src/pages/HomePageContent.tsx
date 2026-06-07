import React from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { AppLayout } from '@/components/layout/AppLayout';
import { PostCard } from '@/components/feed/PostCard';
import { PostSkeleton } from '@/components/feed/PostSkeleton';
import { Post } from '@shared/types';
export function HomePageContent() {
  const { data, isLoading, error } = useQuery<{ items: Post[] }>({
    queryKey: ['posts'],
    queryFn: () => api<{ items: Post[] }>('/api/posts'),
  });
  const posts = data?.items ?? [];
  return (
    <AppLayout container>
      <div className="max-w-xl mx-auto space-y-12 md:space-y-16">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight">Your Feed</h2>
          <div className="text-sm text-brand-primary font-medium cursor-pointer hover:underline">
            Following
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-12"
        >
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => <PostSkeleton key={i} />)
          ) : error ? (
            <div className="text-center py-20 text-muted-foreground">
              Failed to load feed. Please try again.
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              No auras found. Start following creators to see their magic!
            </div>
          ) : (
            posts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <PostCard post={post} />
              </motion.div>
            ))
          )}
        </motion.div>
        {!isLoading && posts.length > 0 && (
          <div className="py-12 text-center text-muted-foreground flex flex-col items-center gap-4">
            <div className="w-8 h-8 rounded-full border-2 border-brand-primary border-t-transparent animate-spin" />
            <p className="text-sm">Fetching more beauty...</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
import React from 'react';
import { Search, Loader2 } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { AppLayout } from '@/components/layout/AppLayout';
import { Input } from '@/components/ui/input';
import { PostThumbnail } from '@/components/profile/PostThumbnail';
import { Skeleton } from '@/components/ui/skeleton';
import { Post } from '@shared/types';
export function ExplorePage() {
  const { data, isLoading } = useQuery<{ items: Post[] }>({
    queryKey: ['explore-posts'],
    queryFn: () => api<{ items: Post[] }>('/api/posts'),
  });
  const posts = data?.items ?? [];
  return (
    <AppLayout container>
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-3 size-5 text-muted-foreground" />
          <Input
            placeholder="Search creators, topics, or trends..."
            className="pl-11 h-12 rounded-2xl bg-muted/50 border-none shadow-soft focus-visible:ring-brand-primary"
          />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1 md:gap-4">
          {isLoading ? (
            Array.from({ length: 12 }).map((_, i) => (
              <Skeleton key={i} className="aspect-square rounded-lg md:rounded-2xl" />
            ))
          ) : (
            posts.map((post, idx) => (
              <div
                key={post.id}
                className={idx % 7 === 0 ? "md:col-span-2 md:row-span-2" : ""}
              >
                <PostThumbnail post={post} />
              </div>
            ))
          )}
        </div>
      </div>
    </AppLayout>
  );
}
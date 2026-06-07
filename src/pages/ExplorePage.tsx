import React from 'react';
import { Search } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Input } from '@/components/ui/input';
import { PostThumbnail } from '@/components/profile/PostThumbnail';
import { MOCK_POSTS } from '@shared/mock-data';
export function ExplorePage() {
  // Shuffle posts for variety in explore
  const explorePosts = [...MOCK_POSTS].sort(() => Math.random() - 0.5);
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
          {explorePosts.map((post, idx) => (
            <div 
              key={post.id} 
              className={idx % 7 === 0 ? "md:col-span-2 md:row-span-2" : ""}
            >
              <PostThumbnail post={post} />
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
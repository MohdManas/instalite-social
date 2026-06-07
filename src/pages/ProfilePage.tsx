import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Grid, Bookmark, Tag } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PostThumbnail } from '@/components/profile/PostThumbnail';
import { MOCK_USERS, MOCK_POSTS } from '@shared/mock-data';
export function ProfilePage() {
  const user = MOCK_USERS[0]; // Self mock
  const userPosts = MOCK_POSTS.filter(p => p.userId === user.id);
  return (
    <AppLayout container>
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-16">
          <Avatar className="w-24 h-24 md:w-40 md:h-40 border-4 border-background shadow-soft">
            <AvatarImage src={user.avatarUrl} alt={user.username} />
            <AvatarFallback>{user.username[0].toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-6 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <h1 className="text-2xl font-bold">{user.username}</h1>
              <div className="flex items-center justify-center gap-2">
                <Button variant="secondary" size="sm" className="rounded-full px-6">Edit Profile</Button>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Settings className="size-5" />
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-8 text-sm sm:text-base">
              <div><span className="font-bold">{user.postsCount}</span> posts</div>
              <div><span className="font-bold">{user.followersCount}</span> followers</div>
              <div><span className="font-bold">{user.followingCount}</span> following</div>
            </div>
            <div className="space-y-1">
              <p className="font-semibold">{user.username}</p>
              <p className="text-muted-foreground whitespace-pre-wrap">{user.bio}</p>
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
          <div className="grid grid-cols-3 gap-1 md:gap-4 mt-6">
            {userPosts.map((post) => (
              <PostThumbnail key={post.id} post={post} />
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
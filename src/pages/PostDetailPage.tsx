import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, ArrowLeft } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { api } from '@/lib/api-client';
import { AppLayout } from '@/components/layout/AppLayout';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Post, User } from '@shared/types';
import { PostSkeleton } from '@/components/feed/PostSkeleton';
export function PostDetailPage() {
  const { postId } = useParams<{ postId: string }>();
  const { data: post, isLoading: isPostLoading } = useQuery<Post>({
    queryKey: ['post', postId],
    queryFn: () => api<Post>(`/api/posts/${postId}`),
    enabled: !!postId,
  });
  const { data: author, isLoading: isAuthorLoading } = useQuery<User>({
    queryKey: ['user', post?.userId],
    queryFn: () => api<User>(`/api/users/${post?.userId}`),
    enabled: !!post?.userId,
  });
  if (isPostLoading || isAuthorLoading) {
    return (
      <AppLayout container>
        <div className="max-w-4xl mx-auto">
          <PostSkeleton />
        </div>
      </AppLayout>
    );
  }
  if (!post || !author) {
    return (
      <AppLayout container>
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold">Post not found</h2>
          <Link to="/home">
            <Button variant="link">Back to home</Button>
          </Link>
        </div>
      </AppLayout>
    );
  }
  return (
    <AppLayout container>
      <div className="max-w-5xl mx-auto">
        <Link to="/home" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
          <ArrowLeft className="mr-2 size-4" /> Back to feed
        </Link>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-border/50 rounded-3xl overflow-hidden shadow-soft bg-card">
          {/* Image Section */}
          <div className="lg:col-span-7 bg-muted aspect-square lg:aspect-auto flex items-center justify-center">
            <img 
              src={post.imageUrl} 
              alt={post.caption} 
              className="w-full h-full object-cover"
            />
          </div>
          {/* Details Section */}
          <div className="lg:col-span-5 flex flex-col h-full max-h-[800px]">
            {/* Header */}
            <div className="p-4 border-b border-border/50 flex items-center justify-between">
              <Link to={`/profile/${author.id}`} className="flex items-center gap-3 group">
                <Avatar className="h-10 w-10 border border-border">
                  <AvatarImage src={author.avatarUrl} />
                  <AvatarFallback>{author.username[0].toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="font-bold text-sm group-hover:underline">{author.username}</span>
                  <span className="text-xs text-muted-foreground">Original Creator</span>
                </div>
              </Link>
              <Button variant="ghost" size="icon" className="rounded-full">
                <MoreHorizontal className="size-5" />
              </Button>
            </div>
            {/* Content & Comments */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              <div className="flex gap-3">
                <Avatar className="h-8 w-8 shrink-0">
                  <AvatarImage src={author.avatarUrl} />
                  <AvatarFallback>{author.username[0]}</AvatarFallback>
                </Avatar>
                <div className="space-y-1">
                  <p className="text-sm">
                    <span className="font-bold mr-2">{author.username}</span>
                    {post.caption}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatDistanceToNow(post.createdAt)} ago
                  </p>
                </div>
              </div>
              {/* Mock Comments */}
              <div className="space-y-4 pt-4 border-t border-border/50">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Comments</p>
                <div className="text-center py-8 text-sm text-muted-foreground">
                  No comments yet. Be the first to share your thoughts!
                </div>
              </div>
            </div>
            {/* Interaction Area */}
            <div className="p-4 border-t border-border/50 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Heart className="size-6 cursor-pointer hover:scale-110 transition-transform" />
                  <MessageCircle className="size-6 cursor-pointer hover:scale-110 transition-transform" />
                  <Send className="size-6 cursor-pointer hover:scale-110 transition-transform" />
                </div>
                <Bookmark className="size-6 cursor-pointer hover:scale-110 transition-transform" />
              </div>
              <div>
                <p className="text-sm font-bold">{post.likesCount} likes</p>
                <p className="text-[10px] text-muted-foreground uppercase mt-1">
                  {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
              <div className="pt-2 flex gap-2">
                <input 
                  type="text" 
                  placeholder="Add a comment..." 
                  className="flex-1 bg-transparent text-sm focus:outline-none"
                />
                <button className="text-brand-primary text-sm font-bold disabled:opacity-50" disabled>
                  Post
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
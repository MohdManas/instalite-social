import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, ArrowLeft, Loader2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { api } from '@/lib/api-client';
import { AppLayout } from '@/components/layout/AppLayout';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Post, User, Comment } from '@shared/types';
import { PostSkeleton } from '@/components/feed/PostSkeleton';
import { useAuthStore } from '@/store/useAuthStore';
import { toast } from 'sonner';
export function PostDetailPage() {
  const { postId } = useParams<{ postId: string }>();
  const queryClient = useQueryClient();
  const currentUser = useAuthStore(s => s.user);
  const [commentText, setCommentText] = useState('');
  const { data: post, isLoading: isPostLoading } = useQuery<Post>({
    queryKey: ['post', postId],
    queryFn: () => api<Post>(`/api/posts/${postId}`),
    enabled: !!postId,
  });
  const { data: author } = useQuery<User>({
    queryKey: ['user', post?.userId],
    queryFn: () => api<User>(`/api/users/${post?.userId}`),
    enabled: !!post?.userId,
  });
  const { data: commentsData } = useQuery<{ items: Comment[] }>({
    queryKey: ['comments', postId],
    queryFn: () => api<{ items: Comment[] }>(`/api/posts/${postId}/comments`),
    enabled: !!postId,
  });
  const commentMutation = useMutation({
    mutationFn: (text: string) => api(`/api/posts/${postId}/comments`, {
      method: 'POST',
      body: JSON.stringify({ userId: currentUser?.id, text }),
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', postId] });
      queryClient.invalidateQueries({ queryKey: ['post', postId] });
      setCommentText('');
      toast.success('Comment posted!');
    },
  });
  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !commentText.trim()) return;
    commentMutation.mutate(commentText);
  };
  if (isPostLoading || !post || !author) {
    return (
      <AppLayout container>
        <div className="max-w-4xl mx-auto"><PostSkeleton /></div>
      </AppLayout>
    );
  }
  return (
    <AppLayout container>
      <div className="max-w-5xl mx-auto">
        <Link to="/home" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="mr-2 size-4" /> Back to feed
        </Link>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-border/50 rounded-3xl overflow-hidden shadow-soft bg-card">
          <div className="lg:col-span-7 bg-muted aspect-square lg:aspect-auto flex items-center justify-center">
            <img src={post.imageUrl} alt={post.caption} className="w-full h-full object-cover" />
          </div>
          <div className="lg:col-span-5 flex flex-col h-full max-h-[800px]">
            <div className="p-4 border-b border-border/50 flex items-center justify-between">
              <Link to={`/profile/${author.id}`} className="flex items-center gap-3">
                <Avatar className="h-10 w-10 border border-border">
                  <AvatarImage src={author.avatarUrl} />
                  <AvatarFallback>{author.username[0].toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="font-bold text-sm">{author.username}</span>
                  <span className="text-xs text-muted-foreground">Original Creator</span>
                </div>
              </Link>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              <div className="flex gap-3">
                <Avatar className="h-8 w-8 shrink-0"><AvatarImage src={author.avatarUrl} /></Avatar>
                <div>
                  <p className="text-sm"><span className="font-bold mr-2">{author.username}</span>{post.caption}</p>
                  <p className="text-xs text-muted-foreground mt-1">{formatDistanceToNow(post.createdAt)} ago</p>
                </div>
              </div>
              <div className="space-y-4 pt-4 border-t border-border/50">
                {commentsData?.items.map(comment => (
                  <div key={comment.id} className="flex gap-3">
                    <Avatar className="h-8 w-8 shrink-0">
                      <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${comment.userId}`} />
                    </Avatar>
                    <div className="space-y-1">
                      <p className="text-sm">{comment.text}</p>
                      <p className="text-[10px] text-muted-foreground">{formatDistanceToNow(comment.createdAt)} ago</p>
                    </div>
                  </div>
                ))}
                {commentsData?.items.length === 0 && (
                  <div className="text-center py-8 text-sm text-muted-foreground">No comments yet.</div>
                )}
              </div>
            </div>
            <form onSubmit={handlePostComment} className="p-4 border-t border-border/50 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Heart className="size-6 cursor-pointer" />
                  <MessageCircle className="size-6" />
                </div>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Add a comment..."
                  className="flex-1 bg-transparent text-sm focus:outline-none"
                />
                <button type="submit" disabled={!commentText.trim() || commentMutation.isPending} className="text-brand-primary text-sm font-bold">
                  {commentMutation.isPending ? <Loader2 className="animate-spin size-4" /> : "Post"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
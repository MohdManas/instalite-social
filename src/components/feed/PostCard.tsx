import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { api } from '@/lib/api-client';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import { Post, User } from '@shared/types';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuthStore } from '@/store/useAuthStore';
import { motion, AnimatePresence } from 'framer-motion';
interface PostCardProps {
  post: Post;
}
export function PostCard({ post }: PostCardProps) {
  const queryClient = useQueryClient();
  const currentUser = useAuthStore(s => s.user);
  const { data: author, isLoading: isAuthorLoading } = useQuery<User>({
    queryKey: ['user', post.userId],
    queryFn: () => api<User>(`/api/users/${post.userId}`),
    enabled: !!post.userId,
  });
  const likeMutation = useMutation({
    mutationFn: () => api(`/api/posts/${post.id}/like`, {
      method: 'POST',
      body: JSON.stringify({ userId: currentUser?.id }),
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['post', post.id] });
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
  const handleLike = () => {
    if (!currentUser) return;
    likeMutation.mutate();
  };
  return (
    <Card className="max-w-xl mx-auto border-none shadow-soft hover:shadow-glow-lg transition-all duration-300">
      <CardHeader className="flex flex-row items-center justify-between p-4">
        <div className="flex items-center gap-3">
          {isAuthorLoading ? (
            <>
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="space-y-1">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-2 w-12" />
              </div>
            </>
          ) : (
            <>
              <Link to={`/profile/${author?.id}`} className="group">
                <Avatar className="h-10 w-10 border border-border group-hover:ring-2 ring-brand-primary ring-offset-2 transition-all">
                  <AvatarImage src={author?.avatarUrl} />
                  <AvatarFallback>{author?.username?.[0]}</AvatarFallback>
                </Avatar>
              </Link>
              <div className="flex flex-col">
                <Link to={`/profile/${author?.id}`} className="font-bold text-sm hover:underline">
                  {author?.username}
                </Link>
                <span className="text-2xs text-muted-foreground">{formatDistanceToNow(post.createdAt)} ago</span>
              </div>
            </>
          )}
        </div>
        <Button variant="ghost" size="icon" className="rounded-full">
          <MoreHorizontal className="size-5" />
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <Link to={`/post/${post.id}`} className="block group overflow-hidden">
          <div className="aspect-square bg-muted relative">
            <img
              src={post.imageUrl}
              alt="Post content"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </Link>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-4 p-4">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-4">
            <motion.button
              whileTap={{ scale: 1.4 }}
              onClick={handleLike}
              className={cn("transition-colors", post.isLiked ? "text-red-500" : "text-foreground")}
            >
              <Heart className={cn("size-6", post.isLiked && "fill-current")} />
            </motion.button>
            <Link to={`/post/${post.id}`}>
              <MessageCircle className="size-6 text-foreground hover:text-brand-primary transition-colors" />
            </Link>
            <Send className="size-6 text-foreground hover:text-brand-primary transition-colors" />
          </div>
          <Bookmark className="size-6 text-foreground cursor-pointer hover:text-brand-primary transition-colors" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-bold">{post.likesCount} likes</p>
          <p className="text-sm">
            <Link to={`/profile/${author?.id}`} className="font-bold mr-2 hover:underline">
              {author?.username}
            </Link>
            {post.caption}
          </p>
          <Link to={`/post/${post.id}`} className="text-sm text-muted-foreground hover:underline pt-1 block">
            View all {post.commentsCount} comments
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}
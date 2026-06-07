import React, { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import { Post, User } from '@shared/types';
import { MOCK_USERS } from '@shared/mock-data';
import { cn } from '@/lib/utils';
interface PostCardProps {
  post: Post;
}
export function PostCard({ post }: PostCardProps) {
  const [liked, setLiked] = useState(false);
  const author = MOCK_USERS.find(u => u.id === post.userId) || MOCK_USERS[0];
  return (
    <Card className="max-w-xl mx-auto border-none shadow-soft hover:shadow-glow-lg transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10 border border-border">
            <AvatarImage src={author.avatarUrl} />
            <AvatarFallback>{author.username[0]}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-bold text-sm hover:underline cursor-pointer">{author.username}</span>
            <span className="text-2xs text-muted-foreground">2 hours ago</span>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="rounded-full">
          <MoreHorizontal className="size-5" />
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <div className="aspect-square bg-muted relative overflow-hidden">
          <img 
            src={post.imageUrl} 
            alt="Post content" 
            className="w-full h-full object-cover"
          />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-4 p-4">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setLiked(!liked)}
              className={cn("transition-transform active:scale-125", liked ? "text-red-500" : "text-foreground")}
            >
              <Heart className={cn("size-6", liked && "fill-current")} />
            </button>
            <MessageCircle className="size-6 text-foreground cursor-pointer" />
            <Send className="size-6 text-foreground cursor-pointer" />
          </div>
          <Bookmark className="size-6 text-foreground cursor-pointer" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-bold">{liked ? post.likesCount + 1 : post.likesCount} likes</p>
          <p className="text-sm">
            <span className="font-bold mr-2">{author.username}</span>
            {post.caption}
          </p>
          <p className="text-sm text-muted-foreground cursor-pointer hover:underline pt-1">
            View all {post.commentsCount} comments
          </p>
        </div>
      </CardFooter>
    </Card>
  );
}
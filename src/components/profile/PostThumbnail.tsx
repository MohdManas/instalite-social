import React from 'react';
import { Heart, MessageCircle } from 'lucide-react';
import { Post } from '@shared/types';
import { Link } from 'react-router-dom';
interface PostThumbnailProps {
  post: Post;
}
export function PostThumbnail({ post }: PostThumbnailProps) {
  return (
    <Link 
      to={`/post/${post.id}`}
      className="group relative aspect-square bg-muted overflow-hidden rounded-lg md:rounded-2xl"
    >
      <img 
        src={post.imageUrl} 
        alt={post.caption} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6 text-white font-bold">
        <div className="flex items-center gap-1">
          <Heart className="size-5 fill-current" />
          <span>{post.likesCount}</span>
        </div>
        <div className="flex items-center gap-1">
          <MessageCircle className="size-5 fill-current" />
          <span>{post.commentsCount}</span>
        </div>
      </div>
    </Link>
  );
}
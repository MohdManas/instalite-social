import { User, Post, Comment } from './types';
export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    username: 'aura_creator',
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop',
    bio: 'Capturing moments through a minimalist lens. 🌌✨',
    followersCount: 1240,
    followingCount: 320,
    postsCount: 12
  },
  {
    id: 'u2',
    username: 'zen_vibe',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    bio: 'Finding peace in the ordinary.',
    followersCount: 890,
    followingCount: 150,
    postsCount: 8
  }
];
export const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    userId: 'u1',
    imageUrl: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&h=800&fit=crop',
    caption: 'Serenity found in the high mountains. The air is different up here.',
    likesCount: 142,
    commentsCount: 24,
    createdAt: Date.now() - 3600000
  },
  {
    id: 'p2',
    userId: 'u1',
    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=800&fit=crop',
    caption: 'Into the deep green. Nature never goes out of style.',
    likesCount: 89,
    commentsCount: 12,
    createdAt: Date.now() - 7200000
  },
  {
    id: 'p3',
    userId: 'u2',
    imageUrl: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=800&fit=crop',
    caption: 'Golden hour hits differently by the lake.',
    likesCount: 256,
    commentsCount: 45,
    createdAt: Date.now() - 86400000
  },
  {
    id: 'p4',
    userId: 'u1',
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=800&fit=crop',
    caption: 'The vastness of the open fields.',
    likesCount: 112,
    commentsCount: 8,
    createdAt: Date.now() - 172800000
  }
];
export const MOCK_COMMENTS: Comment[] = [
  {
    id: 'c1',
    postId: 'p1',
    userId: 'u2',
    text: 'Absolutely breathtaking!',
    createdAt: Date.now() - 1800000
  }
];
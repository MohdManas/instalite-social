export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
export interface User {
  id: string;
  username: string;
  avatarUrl: string;
  bio: string;
  followersCount: number;
  followingCount: number;
  postsCount: number;
}
export interface Post {
  id: string;
  userId: string;
  imageUrl: string;
  caption: string;
  likesCount: number;
  commentsCount: number;
  createdAt: number;
}
export interface Comment {
  id: string;
  postId: string;
  userId: string;
  text: string;
  createdAt: number;
}
export interface Follow {
  id: string;
  followerId: string;
  followingId: string;
  createdAt: number;
}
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
  followingIds?: string[]; // Helpful for UI checks
}
export interface Post {
  id: string;
  userId: string;
  imageUrl: string;
  caption: string;
  likesCount: number;
  commentsCount: number;
  createdAt: number;
  isLiked?: boolean; // Hydrated for current user
}
export interface Comment {
  id: string;
  postId: string;
  userId: string;
  text: string;
  createdAt: number;
}
export interface Like {
  id: string;
  userId: string;
  postId: string;
  createdAt: number;
}
export interface Follow {
  id: string;
  followerId: string;
  followingId: string;
  createdAt: number;
}
export interface AuthResponse {
  user: User;
  token: string;
}
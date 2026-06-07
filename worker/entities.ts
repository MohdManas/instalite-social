import { IndexedEntity } from "./core-utils";
import type { User, Post, Comment, Follow, Like } from "@shared/types";
import { MOCK_USERS, MOCK_POSTS, MOCK_COMMENTS } from "@shared/mock-data";
export class UserEntity extends IndexedEntity<User> {
  static readonly entityName = "user";
  static readonly indexName = "users";
  static readonly initialState: User = {
    id: "", username: "", avatarUrl: "", bio: "",
    followersCount: 0, followingCount: 0, postsCount: 0,
    followingIds: []
  };
  static seedData = MOCK_USERS;
  async incrementStat(key: keyof Pick<User, 'postsCount' | 'followersCount' | 'followingCount'>, delta: number) {
    await this.mutate(s => ({ ...s, [key]: (s[key] || 0) + delta }));
  }
}
export class PostEntity extends IndexedEntity<Post> {
  static readonly entityName = "post";
  static readonly indexName = "posts";
  static readonly initialState: Post = {
    id: "", userId: "", imageUrl: "", caption: "",
    likesCount: 0, commentsCount: 0, createdAt: 0
  };
  static seedData = MOCK_POSTS;
  async incrementStat(key: keyof Pick<Post, 'likesCount' | 'commentsCount'>, delta: number) {
    await this.mutate(s => ({ ...s, [key]: (s[key] || 0) + delta }));
  }
}
export class CommentEntity extends IndexedEntity<Comment> {
  static readonly entityName = "comment";
  static readonly indexName = "comments";
  static readonly initialState: Comment = {
    id: "", postId: "", userId: "", text: "", createdAt: 0
  };
  static seedData = MOCK_COMMENTS;
}
export class FollowEntity extends IndexedEntity<Follow> {
  static readonly entityName = "follow";
  static readonly indexName = "follows";
  static readonly initialState: Follow = {
    id: "", followerId: "", followingId: "", createdAt: 0
  };
}
export class LikeEntity extends IndexedEntity<Like> {
  static readonly entityName = "like";
  static readonly indexName = "likes";
  static readonly initialState: Like = {
    id: "", userId: "", postId: "", createdAt: 0
  };
}
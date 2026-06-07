import { Hono } from "hono";
import type { Env } from './core-utils';
import { ok, bad, notFound, isStr } from './core-utils';
import { UserEntity, PostEntity, CommentEntity, LikeEntity, FollowEntity } from './entities';
import { User, Post, Comment } from "@shared/types";
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  const ensureSeeds = async (env: Env) => {
    await UserEntity.ensureSeed(env);
    await PostEntity.ensureSeed(env);
  };
  // Auth Routes
  app.post('/api/auth/login', async (c) => {
    await ensureSeeds(c.env);
    const { username } = await c.req.json();
    if (!isStr(username)) return bad(c, 'Username required');
    const users = await UserEntity.list(c.env);
    const user = users.items.find(u => u.username === username);
    if (!user) return notFound(c, 'User not found');
    return ok(c, { user, token: 'mock-token' });
  });
  app.post('/api/auth/signup', async (c) => {
    await ensureSeeds(c.env);
    const { username, email } = await c.req.json();
    if (!isStr(username)) return bad(c, 'Username required');
    const id = `u_${Date.now()}`;
    const user: User = { 
      id, username, bio: 'New Aura Creator', avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
      followersCount: 0, followingCount: 0, postsCount: 0, followingIds: []
    };
    await UserEntity.create(c.env, user);
    return ok(c, { user, token: 'mock-token' });
  });
  // User Routes
  app.get('/api/users/:id', async (c) => {
    const id = c.req.param('id');
    const user = await new UserEntity(c.env, id).getState();
    return ok(c, user);
  });
  // Post Routes
  app.get('/api/posts', async (c) => {
    await ensureSeeds(c.env);
    const posts = await PostEntity.list(c.env);
    posts.items.sort((a, b) => b.createdAt - a.createdAt);
    return ok(c, posts);
  });
  app.post('/api/posts', async (c) => {
    const { userId, imageUrl, caption } = await c.req.json();
    if (!isStr(userId) || !isStr(imageUrl)) return bad(c, 'Invalid post data');
    const id = `p_${Date.now()}`;
    const post: Post = { id, userId, imageUrl, caption, likesCount: 0, commentsCount: 0, createdAt: Date.now() };
    await PostEntity.create(c.env, post);
    await new UserEntity(c.env, userId).incrementStat('postsCount', 1);
    return ok(c, post);
  });
  app.get('/api/posts/:id', async (c) => {
    const id = c.req.param('id');
    const post = await new PostEntity(c.env, id).getState();
    return ok(c, post);
  });
  app.post('/api/posts/:id/like', async (c) => {
    const postId = c.req.param('id');
    const { userId } = await c.req.json();
    const likeId = `l_${userId}_${postId}`;
    const likeEntity = new LikeEntity(c.env, likeId);
    const postEntity = new PostEntity(c.env, postId);
    if (await likeEntity.exists()) {
      await LikeEntity.delete(c.env, likeId);
      await postEntity.incrementStat('likesCount', -1);
      return ok(c, { liked: false });
    } else {
      await LikeEntity.create(c.env, { id: likeId, userId, postId, createdAt: Date.now() });
      await postEntity.incrementStat('likesCount', 1);
      return ok(c, { liked: true });
    }
  });
  app.get('/api/posts/:id/comments', async (c) => {
    const postId = c.req.param('id');
    const all = await CommentEntity.list(c.env);
    const comments = all.items.filter(cm => cm.postId === postId).sort((a, b) => b.createdAt - a.createdAt);
    return ok(c, { items: comments });
  });
  app.post('/api/posts/:id/comments', async (c) => {
    const postId = c.req.param('id');
    const { userId, text } = await c.req.json();
    const id = `c_${Date.now()}`;
    const comment: Comment = { id, postId, userId, text, createdAt: Date.now() };
    await CommentEntity.create(c.env, comment);
    await new PostEntity(c.env, postId).incrementStat('commentsCount', 1);
    return ok(c, comment);
  });
  app.post('/api/users/:id/follow', async (c) => {
    const targetId = c.req.param('id');
    const { followerId } = await c.req.json();
    const followId = `f_${followerId}_${targetId}`;
    const followEntity = new FollowEntity(c.env, followId);
    if (await followEntity.exists()) {
      await FollowEntity.delete(c.env, followId);
      await new UserEntity(c.env, followerId).incrementStat('followingCount', -1);
      await new UserEntity(c.env, targetId).incrementStat('followersCount', -1);
      return ok(c, { following: false });
    } else {
      await FollowEntity.create(c.env, { id: followId, followerId, followingId: targetId, createdAt: Date.now() });
      await new UserEntity(c.env, followerId).incrementStat('followingCount', 1);
      await new UserEntity(c.env, targetId).incrementStat('followersCount', 1);
      return ok(c, { following: true });
    }
  });
  app.get('/api/users/:id/posts', async (c) => {
    const userId = c.req.param('id');
    const allPosts = await PostEntity.list(c.env);
    const userPosts = allPosts.items.filter(p => p.userId === userId).sort((a, b) => b.createdAt - a.createdAt);
    return ok(c, { items: userPosts });
  });
}
import { Hono } from "hono";
import type { Env } from './core-utils';
import { ok, bad, notFound, isStr } from './core-utils';
import { UserEntity, PostEntity, CommentEntity, LikeEntity, FollowEntity, StoryEntity, NotificationEntity } from './entities';
import { User, Post, Comment, AuraNotification, Story } from "@shared/types";
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  const ensureSeeds = async (env: Env) => {
    await UserEntity.ensureSeed(env);
    await PostEntity.ensureSeed(env);
    await StoryEntity.ensureSeed(env);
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
  // Stories
  app.get('/api/stories', async (c) => {
    await ensureSeeds(c.env);
    const stories = await StoryEntity.list(c.env);
    stories.items.sort((a, b) => b.createdAt - a.createdAt);
    return ok(c, stories);
  });
  // Notifications
  app.get('/api/notifications/:userId', async (c) => {
    const userId = c.req.param('userId');
    const all = await NotificationEntity.list(c.env);
    const userNotifs = all.items.filter(n => n.recipientId === userId).sort((a, b) => b.createdAt - a.createdAt);
    return ok(c, { items: userNotifs });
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
  app.post('/api/posts/:id/like', async (c) => {
    const postId = c.req.param('id');
    const { userId } = await c.req.json();
    const likeId = `l_${userId}_${postId}`;
    const likeEntity = new LikeEntity(c.env, likeId);
    const postEntity = new PostEntity(c.env, postId);
    const postData = await postEntity.getState();
    if (await likeEntity.exists()) {
      await LikeEntity.delete(c.env, likeId);
      await postEntity.incrementStat('likesCount', -1);
      return ok(c, { liked: false });
    } else {
      await LikeEntity.create(c.env, { id: likeId, userId, postId, createdAt: Date.now() });
      await postEntity.incrementStat('likesCount', 1);
      if (postData.userId !== userId) {
        await NotificationEntity.create(c.env, {
          id: `n_${Date.now()}`, recipientId: postData.userId, senderId: userId,
          type: 'like', postId, createdAt: Date.now()
        });
      }
      return ok(c, { liked: true });
    }
  });
  app.post('/api/posts/:id/comments', async (c) => {
    const postId = c.req.param('id');
    const { userId, text } = await c.req.json();
    const id = `c_${Date.now()}`;
    const postData = await new PostEntity(c.env, postId).getState();
    const comment: Comment = { id, postId, userId, text, createdAt: Date.now() };
    await CommentEntity.create(c.env, comment);
    await new PostEntity(c.env, postId).incrementStat('commentsCount', 1);
    if (postData.userId !== userId) {
      await NotificationEntity.create(c.env, {
        id: `n_${Date.now()}`, recipientId: postData.userId, senderId: userId,
        type: 'comment', postId, createdAt: Date.now()
      });
    }
    return ok(c, comment);
  });
  app.post('/api/users/:id/follow', async (c) => {
    const targetId = c.req.param('id');
    const { followerId } = await c.req.json();
    const followId = `f_${followerId}_${targetId}`;
    const follower = new UserEntity(c.env, followerId);
    const target = new UserEntity(c.env, targetId);
    if (await new FollowEntity(c.env, followId).exists()) {
      await FollowEntity.delete(c.env, followId);
      await follower.mutate(s => ({ ...s, followingCount: Math.max(0, s.followingCount - 1), followingIds: (s.followingIds || []).filter(i => i !== targetId) }));
      await target.mutate(s => ({ ...s, followersCount: Math.max(0, s.followersCount - 1) }));
      return ok(c, { following: false });
    } else {
      await FollowEntity.create(c.env, { id: followId, followerId, followingId: targetId, createdAt: Date.now() });
      await follower.mutate(s => ({ ...s, followingCount: s.followingCount + 1, followingIds: [...(s.followingIds || []), targetId] }));
      await target.mutate(s => ({ ...s, followersCount: s.followersCount + 1 }));
      await NotificationEntity.create(c.env, {
        id: `n_${Date.now()}`, recipientId: targetId, senderId: followerId,
        type: 'follow', createdAt: Date.now()
      });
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
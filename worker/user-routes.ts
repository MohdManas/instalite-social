import { Hono } from "hono";
import type { Env } from './core-utils';
import { ok, bad, notFound } from './core-utils';
import { UserEntity, PostEntity } from './entities';
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  // Ensure seed data is present on every API entry point for this phase
  const ensureSeeds = async (env: Env) => {
    await UserEntity.ensureSeed(env);
    await PostEntity.ensureSeed(env);
  };
  // User Routes
  app.get('/api/users', async (c) => {
    await ensureSeeds(c.env);
    const users = await UserEntity.list(c.env);
    return ok(c, users);
  });
  app.get('/api/users/:id', async (c) => {
    await ensureSeeds(c.env);
    const id = c.req.param('id');
    const entity = new UserEntity(c.env, id);
    if (!(await entity.exists())) return notFound(c, 'User not found');
    const user = await entity.getState();
    return ok(c, user);
  });
  // Post Routes
  app.get('/api/posts', async (c) => {
    await ensureSeeds(c.env);
    const posts = await PostEntity.list(c.env);
    // Sort by createdAt desc for feed
    posts.items.sort((a, b) => b.createdAt - a.createdAt);
    return ok(c, posts);
  });
  app.get('/api/posts/:id', async (c) => {
    await ensureSeeds(c.env);
    const id = c.req.param('id');
    const entity = new PostEntity(c.env, id);
    if (!(await entity.exists())) return notFound(c, 'Post not found');
    const post = await entity.getState();
    return ok(c, post);
  });
  // Fetch posts by a specific user
  app.get('/api/users/:id/posts', async (c) => {
    await ensureSeeds(c.env);
    const userId = c.req.param('id');
    const allPosts = await PostEntity.list(c.env);
    const userPosts = allPosts.items.filter(p => p.userId === userId);
    return ok(c, { items: userPosts, next: null });
  });
}
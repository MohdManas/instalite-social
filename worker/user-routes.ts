import { Hono } from "hono";
import type { Env } from './core-utils';
import { ok, bad } from './core-utils';
import { MOCK_USERS, MOCK_POSTS } from '../shared/mock-data';
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  // Mock API routes for Phase 1
  app.get('/api/users', async (c) => {
    return ok(c, { items: MOCK_USERS, next: null });
  });
  app.get('/api/users/:id', async (c) => {
    const user = MOCK_USERS.find(u => u.id === c.req.param('id'));
    return user ? ok(c, user) : bad(c, 'User not found');
  });
  app.get('/api/posts', async (c) => {
    return ok(c, { items: MOCK_POSTS, next: null });
  });
  app.get('/api/posts/:id', async (c) => {
    const post = MOCK_POSTS.find(p => p.id === c.req.param('id'));
    return post ? ok(c, post) : bad(c, 'Post not found');
  });
}
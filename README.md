# Cloudflare Workers + React Template

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/MohdManas/instalite-social)

A production-ready starter template combining React, Vite, TypeScript, and Cloudflare Workers with Durable Objects for stateful backend logic. Ideal for building scalable full-stack applications on Cloudflare's edge network.

## Features

- Modern React frontend with TypeScript and Tailwind CSS
- Cloudflare Workers backend using Hono router and Durable Objects
- Built-in entity management with IndexedEntity pattern for CRUD operations
- Pre-configured shadcn/ui components and theming
- React Query for data fetching and caching
- Type-safe API client and shared types between frontend and worker
- Error handling, theming, and mobile-responsive design
- One-click deployment to Cloudflare Workers

## Tech Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, shadcn/ui, TanStack Query, React Router
- **Backend**: Cloudflare Workers, Hono, Durable Objects, TypeScript
- **Utilities**: Immer, date-fns, lucide-react, sonner (toast notifications)
- **Deployment**: Wrangler, Cloudflare Workers

## Getting Started

### Prerequisites

- Bun (v1.0+)
- Cloudflare account (for deployment)

### Installation

Clone the repository and install dependencies:

```bash
bun install
```

### Development

Start the local development server:

```bash
bun run dev
```

The app will be available at `http://localhost:3000`. Changes to the frontend and worker code are hot-reloaded.

To run linting:

```bash
bun run lint
```

### Building

Create a production build:

```bash
bun run build
```

Preview the production build locally:

```bash
bun run preview
```

## Usage

The template includes example entities (Users and ChatBoards) demonstrating Durable Object-backed storage, indexing, and API routes. Explore:

- `worker/entities.ts` for custom entity definitions
- `worker/user-routes.ts` for adding API endpoints
- `src/pages/HomePage.tsx` as the starting point for your UI

Replace the demo content in `HomePage.tsx` with your application logic while retaining the existing layout, hooks, and API client.

## Deployment

Deploy directly to Cloudflare Workers:

```bash
bun run deploy
```

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/MohdManas/instalite-social)

After deployment, update your Cloudflare dashboard settings (Durable Object migrations, environment variables) as needed. The `wrangler.jsonc` and `tsconfig.worker.json` files are pre-configured for production use.

## License

MIT
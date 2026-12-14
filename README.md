# Blog-It

A blogging app where you can sign up, write, edit and read posts.

**Live demo:** https://blog-it-ashy.vercel.app/

| Home | Feed | Post |
| --- | --- | --- |
| ![Home page](docs/screenshots/home.png) | ![Feed](docs/screenshots/feed.png) | ![Post page](docs/screenshots/post.png) |

- `frontend/`: React, Vite and Tailwind, deployed on Vercel.
- `backend/`: Hono on Cloudflare Workers, with Prisma Accelerate and PostgreSQL.
- `common/`: Zod input schemas. The apps use the published `@tested-demo/honoapp` package, not this folder.

## Local development

Backend (needs [bun](https://bun.sh)):

```sh
cd backend
bun install
cp wrangler.example.toml wrangler.toml
cp .dev.vars.example .dev.vars   # set both values
cp .env.example .env             # direct database URL, for migrations
bun run generate
bun run migrate
bun run dev
```

Frontend:

```sh
cd frontend
npm ci
cp .env.example .env.local
npm run dev
```

## Deploy

Do these steps in this order.

1. In `backend/`, run `bun run migrate` against the production database.
2. Run `wrangler secret put DATABASE_URL`.
3. Run `wrangler secret put JWT_SECRET`. Use a new, long, random value.
4. Run `bun run deploy`.
5. Set `VITE_BACKEND_URL` in Vercel.
6. Deploy the frontend.

## Known limits

- The API has no rate limit. Add a Cloudflare rate limiting rule for `/api/v1/user/*`.
- The browser keeps the session token in `localStorage`.
- You cannot delete posts.

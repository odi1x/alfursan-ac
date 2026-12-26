# أكاديمية همة الفرسان الرياضية — Academy website

Next.js (App Router, RTL Arabic) site for the academy: public home page, per-branch pages, and an
admin panel (branches, packages, coaches, players, reviews, hero, announcements) backed by
PostgreSQL on [Neon](https://neon.tech) via Prisma ORM 7.

Deployed to **Cloudflare Workers** through [OpenNext](https://opennext.js.org/cloudflare) — see
[Deploying](#deploying-cloudflare-workers) below.

## Getting started

```bash
npm install
```

Create a `.env` file (gitignored) with:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST-pooler.REGION.aws.neon.tech/DATABASE?sslmode=require"
```

Then run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). For admin pages also set
`NEXTAUTH_SECRET` and `NEXTAUTH_URL=http://localhost:3000` in `.env` (or pass them as env vars).

Optional — admin image uploads use [ImageKit](https://imagekit.io); set these to enable them:

```bash
NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY="..."
NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT="https://ik.imagekit.io/YOUR_ENDPOINT"
IMAGEKIT_PRIVATE_KEY="..."
```

## Database

- Schema: `prisma/schema.prisma` (PostgreSQL). CLI connection settings live in `prisma.config.ts`.
- The Prisma client is generated into `src/generated/prisma` (gitignored) with the new
  `prisma-client` generator, `runtime = "workerd"` and `compilerBuild = "small"` — required for
  Cloudflare Workers (static WASM query-compiler import instead of runtime compilation).
- `src/lib/prisma.ts` wires the Neon serverless driver adapter (`@prisma/adapter-neon`) lazily.

Useful commands:

```bash
npm run db:push   # push schema changes to the database in DATABASE_URL
npm run db:seed   # idempotent seed (only fills missing data, never deletes)
```

### Branches

Branches are database rows, not hardcoded pages. Each branch has its own packages, its own
contact details, and optional per-branch content sections (ages, training times, days, coaches,
activities). Manage them under **الإدارة → الفروع**, where you can also copy a branch's packages
onto another branch as a starting point.

Content added per branch is stored in the `BranchContent` table. After changing the schema, run
`npm run db:push` against the production database.

## Deploying (Cloudflare Workers)

Pushes to `main` deploy automatically via GitHub Actions
(`.github/workflows/deploy.yml`): the workflow runs `opennextjs-cloudflare build` (which runs
`npm run build`, Turbopack) and then `wrangler deploy`.

One-time setup:

1. Create a Cloudflare API token (dash.cloudflare.com → Profile → API Tokens, template
   "Edit Cloudflare Workers") with access to Workers Scripts, Workers Routes and Accounts.
2. Add it to the GitHub repo as a secret named `CLOUDFLARE_API_TOKEN`
   (Settings → Secrets and variables → Actions).
3. Worker secrets are already configured on `alfursan-ac`:
   `DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`. Rotate them with:

   ```bash
   npx wrangler secret put DATABASE_URL   # etc.
   ```

4. Optional: add `NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY` and `NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT` as
   GitHub repo secrets to enable admin image uploads (they are inlined at build time).

Live URL: https://alfursan-ac.abodi943211.workers.dev

Notes:

- **Build on Windows:** local `next dev` / `next build` work fine, but the OpenNext Cloudflare
  bundle is only produced correctly on Linux — CI does it. Don't run `npm run cf:build` locally
  on Windows and deploy its output.
- `wrangler.jsonc` defines the worker (`alfursan-ac`), its assets binding and self-reference.
- Local preview of the built worker: `npm run cf:preview` (requires a prior `npm run cf:build`).

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [OpenNext Cloudflare adapter](https://opennext.js.org/cloudflare)
- [Prisma ORM 7 driver adapters](https://www.prisma.io/docs/orm/v7/core-concepts/supported-databases/database-drivers)
- [Deploy Prisma to Cloudflare Workers](https://www.prisma.io/docs/orm/v7/prisma-client/deployment/edge/deploy-to-cloudflare)

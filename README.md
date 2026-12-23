# Aash Meds

A Next.js pharmacy storefront and staff-console demo.

## Requirements

- Node.js 20.9.0 or newer
- npm

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To test the production build locally:

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this project to a Git provider such as GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected **Next.js** framework and default build/output settings. The project already provides `npm run build`, and `package-lock.json` lets Vercel install the locked npm dependencies.
4. Deploy. Vercel will build the project and create deployments from future pushes to the connected branch.

No environment variables are currently required. If you add any later, configure them in the Vercel project settings and keep their values out of Git.

See the [Vercel Next.js deployment guide](https://vercel.com/docs/frameworks/full-stack/nextjs) for details.

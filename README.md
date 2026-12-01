# Shahzado

A romantic single-page site built with TanStack Start, React, and Tailwind CSS.

## Deploy to Vercel

1. Import `Zyxan322/Shahzado` into Vercel.
2. Keep the project root at the repository root and use `bun run build` as the build command.
3. Leave the output directory and environment variables unset. Nitro is configured to emit Vercel-ready output, and Node.js 22.12 or newer is declared in `package.json`.

The music file is hosted by the project's existing Lovable asset endpoint. `vercel.json` proxies its asset URL so the player continues to work without adding the audio binary to this repository. Keep that Lovable preview available, or move the audio file to `public/` and update the rewrite if you want the deployment to be independent of Lovable.

## Local development

```sh
bun install --frozen-lockfile
bun run dev
```

Create a production build with `bun run build`.

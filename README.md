# Kyaw Zin Myint — Portfolio

A responsive personal portfolio built with Next.js 16, React 19, TypeScript, and Tailwind CSS.

## Edit the content

- Personal details and the GitHub URL: [`lib/site.ts`](lib/site.ts)
- Navigation and skills: [`lib/content.ts`](lib/content.ts)
- Page structure and sections: [`app/page.tsx`](app/page.tsx)
- Colors, typography, and motion: [`app/globals.css`](app/globals.css)

The project section is an honest starting point while real case studies are being built. Replace its title, description, tags, and links as new work is ready.

Before deployment, set `NEXT_PUBLIC_SITE_URL` to the final domain so social preview links resolve correctly.

## Run locally

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production build

```bash
npm run build
npm run start
```

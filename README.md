# Kyaw Zin Myint — Portfolio

A responsive personal portfolio for **Kyaw Zin Myint**, a full-stack developer working across React, Next.js, Node.js, APIs, and data-driven products.

The site is built with Next.js 16 and Tailwind CSS. It presents a concise introduction, selected work, a practical skills overview, and direct email contact details in a calm, editorial layout.

## Highlights

- Responsive layout for desktop, tablet, and mobile
- Sticky navigation with a mobile menu
- Clear hero section with a direct email call to action
- Selected work section with an editable project card
- Full-stack toolkit covering frontend, backend, data, and mobile
- Accessible focus states, skip link, and reduced-motion support
- Custom favicon and generated Open Graph social preview
- No database or backend service required to serve the portfolio

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 App Router |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Fonts | Locally hosted Geist and Geist Mono |
| Icons | Inline SVG components |
| Deployment | Vercel Hobby plan |

## Getting started

### Requirements

- Node.js 20 or newer
- npm

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production build

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

## Project structure

```text
app/
  layout.tsx             Root layout, fonts, and metadata
  page.tsx               Portfolio page and sections
  globals.css            Theme, layout helpers, and motion
  opengraph-image.tsx    Generated social preview image
  icon.svg               Site icon
components/
  icons.tsx              Inline SVG icons
  mobile-nav.tsx         Client-side mobile navigation
  project-visual.tsx     Project preview artwork
lib/
  content.ts             Navigation, skills, and section content
  site.ts                Name, role, email, and GitHub details
public/                  Static assets
```

## Customizing the portfolio

### Personal details

Update [`lib/site.ts`](lib/site.ts) for the name, role, email, and GitHub profile.

```ts
export const site = {
  name: "Kyaw Zin Myint",
  shortName: "Kyaw Zin Myint",
  initials: "KZ",
  role: "Full-stack developer",
  email: "kyawzinmyint481322@gmail.com",
  github: "https://github.com/kyawzin0-7-1",
  githubHandle: "@kyawzin0-7-1",
} as const;
```

### Skills and navigation

Update [`lib/content.ts`](lib/content.ts) to change the navigation links or the frontend, backend, and mobile skill groups.

### Projects

The work section currently includes an honest starting point for the portfolio itself. Add real project titles, descriptions, technologies, and links as they become available.

### Design and copy

- Page structure and section copy: [`app/page.tsx`](app/page.tsx)
- Colors, typography, spacing helpers, and motion: [`app/globals.css`](app/globals.css)

## Deploy to Vercel

The project is ready for Vercel's free Hobby plan.

### 1. Push to GitHub

Create a GitHub repository, then connect the local project and push the `main` branch:

```bash
git add .
git commit -m "Build portfolio website"
git remote add origin https://github.com/kyawzin0-7-1/Portfolio.git
git push -u origin main
```

If the remote is already configured, use:

```bash
git push -u origin main
```

### 2. Import into Vercel

1. Sign in to [Vercel](https://vercel.com) with GitHub.
2. Choose **Add New → Project**.
3. Import the `Portfolio` repository.
4. Keep the detected framework as **Next.js**.
5. Leave the root directory as `./`.
6. Click **Deploy**.

Vercel will provide a free URL in this format:

```text
https://your-project.vercel.app
```

### 3. Set the production URL

On Vercel, the metadata URL automatically falls back to the project's production domain. To use a custom domain instead, add this environment variable in **Project Settings → Environment Variables**:

```text
NEXT_PUBLIC_SITE_URL=https://your-project.vercel.app
```

Add it to the **Production** environment, then redeploy. This ensures social preview links use the custom domain instead of the default Vercel URL.

### 4. Publish updates

Once the GitHub repository is connected, every push to `main` creates a new production deployment automatically:

```bash
git add .
git commit -m "Update portfolio"
git push
```

### Deploy from the terminal

If you prefer not to connect GitHub, you can deploy directly with the Vercel CLI:

```bash
npx vercel login
npx vercel --prod
```

The CLI will create a Vercel project and return the deployment URL. GitHub integration is still recommended for automatic deployments.

## Contact

- Email: [kyawzinmyint481322@gmail.com](mailto:kyawzinmyint481322@gmail.com)
- GitHub: [@kyawzin0-7-1](https://github.com/kyawzin0-7-1)

---

Personal portfolio project for Kyaw Zin Myint.

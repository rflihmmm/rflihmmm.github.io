# rflihmmm portfolio

Personal portfolio website for a Software Engineer
focused on pragmatic web systems, reliable APIs, and minimalist interfaces.

## Built with

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui and Base UI primitives
- Lucide React
- Geist variable font

## Features

- Responsive portfolio layout for desktop and mobile.
- Hero section with profile details and social links.
- Experience section with optional company profile links.
- Project cards with case-study dialogs and repository links.
- Project category filter, disabled until the portfolio has enough projects.
- Contact form validation with `mailto:` email draft generation.
- Light and dark theme support.
- Custom inline SVG icons for GitHub, LinkedIn, and Instagram.
- Custom `rf` SVG favicon.

## Getting started

### Requirements

- Node.js
- Bun

### Install dependencies

```bash
bun install
```

### Start development server

```bash
bun run dev
```

### Build for production

```bash
bun run build
```

### Preview production build

```bash
bun run preview
```

## Available scripts

| Script | Description |
| --- | --- |
| `bun run dev` | Start the Vite development server. |
| `bun run build` | Type-check and build the production bundle. |
| `bun run lint` | Run Oxlint. |
| `bun run typecheck` | Run TypeScript type checking without emitting files. |
| `bun run format` | Format TypeScript and TSX files with Prettier. |
| `bun run preview` | Preview the production build locally. |

## Project structure

```text
src/
├── components/
│   ├── icons/              # Custom brand SVG icons
│   ├── ui/                 # Reusable UI primitives
│   ├── contact-section.tsx
│   ├── experience-section.tsx
│   ├── hero-section.tsx
│   ├── navbar.tsx
│   ├── projects-section.tsx
│   ├── stack-section.tsx
│   └── theme-provider.tsx
├── data/
│   └── portfolio.ts        # Profile, experience, project, and stack data
├── lib/
│   └── utils.ts            # Shared utilities
├── App.tsx
├── index.css
└── main.tsx
public/
└── favicon.svg
```

## Updating portfolio content

Edit `src/data/portfolio.ts` to update:

- Profile information and social links.
- Work experience and optional company profiles.
- Projects, case studies, repositories, and live URLs.
- Technology stack groups.

Set `ENABLE_PROJECT_FILTER` in `src/components/projects-section.tsx` to `true`
when the project list is large enough to need category filtering.

## Contact form

The portfolio is static. The contact form validates its fields in the browser,
then opens the visitor's email client with a pre-filled `mailto:` draft. It does
not send or store messages on a server.

## Deployment

Run `bun run build`, then deploy the generated `dist/` directory to any static
hosting provider.

## License

Portfolio content belongs to Rafli Hamdani. Source code licensing is not
specified yet.

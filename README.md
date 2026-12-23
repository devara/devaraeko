# devaraeko.com — Web Profile

Personal web profile for **Devara Eko Katon Mahardika**, Software Engineer. Built with SvelteKit (Svelte 5), Tailwind CSS v4, and Paraglide JS for bilingual content (English / Bahasa Indonesia), fully prerendered to static files.

## Stack

- **Framework:** SvelteKit 3 + Svelte 5 (runes) with `@sveltejs/adapter-static`
- **Styling:** Tailwind CSS v4, self-hosted Inter + JetBrains Mono (Fontsource)
- **i18n:** Paraglide JS — URL-based locale (`/` for English, `/id` for Bahasa Indonesia)
- **Animations:** native Svelte attachments + built-in `svelte/transition` and `svelte/motion`, respecting `prefers-reduced-motion`
- **SEO:** localized meta tags, canonical + hreflang, Open Graph, JSON-LD (`Person`), `sitemap.xml`, `robots.txt`

## Commands

```sh
pnpm install
pnpm run dev        # dev server
pnpm run build      # prerender to ./build
pnpm run preview    # preview the production build
pnpm run check      # svelte-check (types)
pnpm run lint       # prettier --check + eslint
pnpm run format     # prettier --write
```

## Where to edit

| What                                                                                       | Where                                                                              |
| ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| All profile content (summary, experience, skills, education, contact copy, links) in EN/ID | `src/lib/data/content.ts`                                                          |
| Small UI strings (nav, buttons, badges) in EN/ID                                           | `messages/en.json`, `messages/id.json`                                             |
| CV download file                                                                           | `static/cv/devara-eko-katon-mahardika-cv-2026.pdf` (linked via `profile.links.cv`) |
| Sections                                                                                   | `src/lib/components/`                                                              |
| Theme tokens, fonts, reveal/spotlight/marquee styles                                       | `src/routes/layout.css`                                                            |
| Scroll reveal, spotlight, tilt helpers                                                     | `src/lib/attachments.ts`                                                           |
| Meta tags, hreflang, JSON-LD, site URL                                                     | `src/routes/+layout.svelte`                                                        |
| Sitemap                                                                                    | `src/routes/sitemap.xml/+server.ts`                                                |

## Notes

- Translations are type-safe: both locales must satisfy `ProfileContent`. Add new content keys to both `en` and `id` entries.
- After editing `messages/*.json`, the Paraglide output in `src/lib/paraglide/` is regenerated automatically by the Vite plugin on dev/build (the folder is gitignored).
- The site domain is currently set to `https://devaraeko.com` in `src/routes/+layout.svelte` and `src/routes/sitemap.xml/+server.ts`. Update both constants if the domain changes.
- Deploy: `pnpm run build` outputs static files to `build/`; host it on any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages). No server runtime required.

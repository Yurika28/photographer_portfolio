# Bagus Ananda — Photographer & Videographer Portfolio

A portfolio website for Bagus Ananda, a photographer and videographer based in Bali specializing in events, weddings, and graduation photography — built for showcasing his work and letting prospective clients browse his gallery by category.

**Live demo:** [geenphovid-graphy.vercel.app](https://geenphovid-graphy.vercel.app/)

## Features

- Animated hero header with a parallax profile image and scroll-driven "About Me" section
- Shuffled masonry photo grid and rotating video strips on the home page
- Full photo gallery (`/foto`) and video gallery (`/videos`), filterable by category (Event / Wedding / Graduation)
- Media served from Cloudinary for fast, optimized delivery
- Internal API route to sync media from Google Drive into Supabase Storage for archival/admin use

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 15](https://nextjs.org) (App Router, Server Components, Turbopack dev server) |
| Language | TypeScript |
| UI library | React 19 |
| Styling | Tailwind CSS v4 |
| Media hosting/delivery | Cloudinary |
| File sync source | Google Drive API (`googleapis`) |
| Backend data store | Supabase (Postgres + Storage) |
| Image processing | `sharp` |
| Icons | `react-icons` |
| HTTP client | `axios` |
| Hosting | Vercel |
| Linting | ESLint 9 (`eslint-config-next`) |

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Home page
│   ├── layout.tsx            # Root layout + metadata
│   ├── foto/page.tsx         # Photo gallery page
│   ├── videos/page.tsx       # Video gallery page
│   └── api/drive-to-supabase/ # Google Drive → Supabase sync endpoint
├── components/               # UI components (Header, Specialty, PhotoList, VideoStrip, CategoryTabs, ...)
├── library/                  # Data-fetching + client helpers (Cloudinary, Supabase, Google Drive, getPhotos, getEventVideos)
└── config/                   # Static config (contact links)
```

# End-Sem Academy

A free course platform for end-semester exam preparation. Courses are built from curated YouTube playlists and organised into units; students track progress and keep notes.

- **Live site:** https://endsem.prakashswami.tech (Vercel, deploys from `main`)
- **Repo:** github.com/sprakash2006/sem6
- **Courses:** AIML, CNS (Cryptography & Network Security), GenAI (Generative AI), IP (Image Processing), HLD (High Level Design / System Design)

## Layout

| Path | What it is |
|---|---|
| `courses.js` | **Source of truth** for the catalog: courses → units (`modules`) → lectures (`id` = YouTube video ID, `title`, `duration`, `channel`, optional `tag`/`note`). |
| `web/` | The app: React 18 + Vite + React Router + Supabase (Auth + Postgres). |
| `web/src/data/lectures.js` | **Generated** from `courses.js`. Never edit by hand. |
| `web/src/data/catalog.js` | Derived course data plus the per-course learning outcomes (`OUTCOMES`). |
| `web/src/components/CourseCard.jsx` | Course cards; `SUBJECT_ART` holds each course's line illustration. |
| `web/src/pages/` | `Landing` (public home `/`), `Home` (`/my-learning`), `Course`, `Learn` (player), `Search`, `Account`, `Admin`, `Auth` (login, register, OTP verify). |
| `web/src/components/BookLoader.jsx` | Flipping-book loading screen. Its CSS is inline in `web/index.html`, so it also shows before the JS loads. |
| `web/supabase/migrations/` | SQL migrations, run by hand in the Supabase SQL Editor. |
| `reports/`, `research_notes/` | Syllabus coverage audits of the playlists. Not part of the app. |

## Commands (run in `web/`)

- `npm run dev` starts the dev server. For UI work without Supabase: `VITE_DEMO_MODE=true npx vite` (accounts live in the browser; the email code is always `123456`).
- `npm run build` must pass before committing.
- `node scripts-gen-data.cjs` regenerates `src/data/lectures.js` after any change to `../courses.js`.

## Adding a course

1. Append it to `courses.js` (`id`, `code`, `title`, `summary`, `modules`). Keep the playlist's order; split it into units where the topic changes. Unit ids follow `<id>-u1`, codes `<CODE>-U1`.
2. Run `node scripts-gen-data.cjs`.
3. Add a `--t-<id>` colour in `web/src/styles.css` (`:root`) and the matching `.t-<id>` background rule.
4. Add line art for it to `SUBJECT_ART` in `CourseCard.jsx`.
5. Add learning outcomes to `OUTCOMES` in `catalog.js`.
6. Update the subject lists in `README.md`, `web/README.md` and the `<meta name="description">` in `web/index.html`.

YouTube playlist pages can be read without an API key (the `ytInitialData` JSON plus the `youtubei/v1/browse` continuation). Some entries carry no channel name; get it from `https://www.youtube.com/oembed?format=json&url=…`. YouTube's terms forbid scraping, so for anything recurring prefer the official YouTube Data API.

## Product rules (decided by the owner — keep them)

- **Never show total lecture counts or total video time** on the site (no "625 lectures", "164h of video", "0/153"). They are allowed only inside a course's own content listing: the "Course content" section of the course page, per-unit lengths in the curriculum, and the player's content sidebar. Personal stats (lectures *you* completed, time *you* watched, % complete) are fine but never shown as "x/total". Docs and meta tags don't quote totals either.
- **Anyone can register with any email address.** The old `@vit.edu`-only rule was removed in the app and by migration `20261130000000_allow_any_email.sql`. Don't re-run `init.sql` on the live database: it would re-add the `@vit.edu` trigger.
- The course is called **"Generative AI"**, never "Generative AI (MDM)".
- `/` is the public home page for everyone. The signed-in dashboard lives at **`/my-learning`**; logins, OTP verification and guest-only redirects all go there.
- The footer shows, in bold black: "Creators can ask for removal at prakashswami.dev@gmail.com." Keep it.
- **YouTube embed rules:** never put ads on or next to the player, never gate or charge for access to the lectures (no paywall, no "watch an ad to unlock"), never hide YouTube's branding or download the videos. Monetisation, if any, goes on the owner's own original content (notes, summaries) or donations.

## Look and feel

- Fonts: IBM Plex Sans (body), Manrope (headings), IBM Plex Mono.
- Palette (CSS variables in `web/src/styles.css`): forest `#09251C` (primary buttons, brand mark, active states), amber `#A55704` (links, accents), sand `#F3D2AF` and cream `#F8EADC` (small accents only). Backgrounds are snow white `#FFFAFA` (subtle fills `#F7F5F5`), never pure white and never cream: cream and sand only on small accents (icon tiles, tags, pills). Any other colour is a darker tone (crimson `#7A2230` for errors). One colour per course (`--t-aiml`, `--t-cns`, `--t-genai`, `--t-ip`, `--t-hld`).
- Light mode only. Text is black (secondary text is black at lower opacity); borders and shadows use graphite `#383A3F`. No gradients, glows or decorative motion.
- Icons are the small inline stroke SVGs in `web/src/components/Icon.jsx`; no emoji in the UI.

## Working conventions

- Commit straight to `main` and push when the owner asks; Vercel deploys from `main`.
- Short imperative commit subjects, e.g. "Add High Level Design (System Design) course".
- After UI changes, check them in a browser in demo mode, both logged out and logged in.
- Database changes go in a new, re-runnable migration in `web/supabase/migrations/`, and the owner runs it in the Supabase SQL Editor. Remind them to do so.

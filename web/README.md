# End-Sem Academy

A course platform for VIT students' end-semester preparation: 5 courses (AIML, CNS, Generative AI, Image Processing, HLD), 30 units and 625 lectures streamed from YouTube. Only `@vit.edu` emails can register, and every account is confirmed with a 6-digit email code. Progress, notes and every action are stored in Supabase.

Built with React 18, Vite, React Router and Supabase (Auth and Postgres).

## 1. Create the database

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor → New query**, paste all of `supabase/migrations/20261129000000_init.sql` and click **Run**. It can be run again safely.
   With the Supabase CLI you can instead run `supabase link` followed by `supabase db push`.

The migration creates:

| Object | Purpose |
|---|---|
| `enforce_vit_email` trigger on `auth.users` | Rejects any sign-up or email change that isn't `name@vit.edu`, on the server. |
| `profiles` | Name, email, PRN, branch, year, role, verified-at, last login, login count |
| `lecture_progress` | Completed lectures and seconds watched per lecture |
| `course_state` | Last lecture opened in each course (for "Continue learning") |
| `lecture_notes` | Private notes per lecture |
| `activity_logs` | Append-only log of every action (see below) |
| `admin_user_overview` view | Per-student totals for the Admin page |
| RLS policies | Students only see their own rows. Admins can read everything. Logs can't be edited or deleted. |

## 2. Turn on email codes (OTP)

In the Supabase dashboard:

1. **Authentication → Sign In / Providers → Email**: keep **Enable Email provider** and **Confirm email** on. Set **Email OTP Length** to `6` and **Email OTP Expiration** to `3600` seconds.
2. **Authentication → Emails → Templates → Confirm signup**: replace the body so it sends the code instead of a link:

   ```html
   <h2>Confirm your End-Sem Academy account</h2>
   <p>Your verification code is:</p>
   <p style="font-size:28px;font-weight:700;letter-spacing:6px">{{ .Token }}</p>
   <p>It expires in 1 hour. If you didn't sign up, ignore this email.</p>
   ```
   Subject: `Your End-Sem Academy code: {{ .Token }}`
3. **Authentication → URL Configuration**: set **Site URL** to where the app runs, for example `http://localhost:5173`.
4. **Recommended:** under **Authentication → Emails → SMTP Settings**, add your own SMTP server (for example Resend, Brevo or Gmail SMTP). Supabase's built-in sender only allows a few emails per hour and is meant for testing.

## 3. Run the app

```powershell
cd web
copy .env.example .env.local   # then paste your Project URL and anon key (Project Settings → API)
npm install
npm run dev
```

Open http://localhost:5173, register with your `@vit.edu` email, and enter the code from the email.

**Make yourself an admin:** after registering, run this in the SQL Editor:

```sql
update public.profiles set role = 'admin' where email = 'your.name@vit.edu';
```

The **Admin** item then appears in your account menu, with every student and the latest activity.

**Production build:** run `npm run build`, then deploy the `dist/` folder to Vercel, Netlify or Cloudflare Pages. Set the two `VITE_SUPABASE_*` variables in the host's settings and add the deployed URL to Supabase's URL Configuration. Configure the host to serve `index.html` for all routes (single-page app).

## What is logged

Each row in `activity_logs` records the student, the event, the course, unit and video, the page path, a per-tab session ID, the browser's user agent, extra details in `metadata`, and the time.

| Event | When |
|---|---|
| `signup` | Account created (written by the database) |
| `email_verified`, `login`, `logout` | Authentication |
| `page_view` | Every screen opened |
| `course_viewed`, `lecture_opened` | Browsing |
| `video_play`, `video_pause`, `video_ended` | Player |
| `lecture_completed`, `lecture_uncompleted` | Progress, with source `manual` or `video_ended` |
| `note_saved` | Notes |
| `search` | Search query text |

Watch time is added to `lecture_progress.watch_seconds` every 15 seconds while a video plays. IP addresses aren't visible to a browser app. Supabase records them for sign-ins under **Authentication → Logs**.

## Preview without Supabase

For UI work only: `VITE_DEMO_MODE=true npm run dev` keeps accounts in the browser, and the email code is always `123456`. Demo mode is switched off in production builds.

## Updating lectures

The lecture catalog lives in `../courses.js` (subjects → units → lectures). After editing it, regenerate the app's data:

```powershell
node scripts-gen-data.cjs
```

Lecture tags: `added` fills a syllabus gap, `optional` is beyond the core syllabus, and `cpp` is a from-scratch implementation lecture. The `cpp` lectures are listed after each AIML unit's theory. See `../reports/End sem playlist syllabus coverage.md` for why each lecture was added.

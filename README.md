# End-Sem Academy

A course platform for VIT students' end-semester exam preparation in AIML, Cryptography & Network Security, Generative AI (MDM), Image Processing and High Level Design. It has 5 courses, 30 units and 625 lectures streamed from YouTube. Anyone can register with any email address, each confirmed with an emailed code. Progress, notes and activity are stored in Supabase.

| Path | What it is |
|---|---|
| [`web/`](web/) | The React + Vite app, with Supabase auth and the database migration. **Setup instructions are in [`web/README.md`](web/README.md).** |
| [`courses.js`](courses.js) | The lecture catalog (subjects → units → lectures). The app's data is generated from it. |
| [`reports/`](reports/) | Syllabus coverage audit of the playlists against the official VIT syllabi |
| [`research_notes/`](research_notes/) | Source notes behind the audit |

## Quick start

```powershell
cd web
copy .env.example .env.local   # add your Supabase URL and anon key
npm install
npm run dev
```

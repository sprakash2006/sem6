import { useEffect, useState } from "react";
import { initials } from "../components/Header";
import { backend } from "../lib/backend";
import { useSession } from "../lib/session";
import { COURSES, courseById, fmtLong } from "../data/catalog";

export const EVENT_LABELS = {
  login: "Logged in", logout: "Logged out", email_verified: "Verified email", page_view: "Viewed page",
  course_viewed: "Opened course", lecture_opened: "Opened lecture", video_play: "Played video", video_pause: "Paused video",
  video_ended: "Finished video", lecture_completed: "Marked complete", lecture_uncompleted: "Marked incomplete",
  note_saved: "Saved note", search: "Searched",
};

export function describe(row) {
  const c = row.course_id && courseById(row.course_id);
  const m = c && c.modules.find((x) => x.id === row.module_id);
  const v = m && m.lectures.find((x) => x.videoId === row.video_id);
  if (row.event === "search") return `“${(row.metadata && row.metadata.query) || ""}”`;
  if (v) return `${m.code} · ${v.title}`;
  if (c) return c.title;
  return row.path || "";
}

export const fmtTime = (iso) => new Date(iso).toLocaleString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

export default function Account() {
  const { user, profile, progress } = useSession();
  const [rows, setRows] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    backend.myActivity(60).then(setRows).catch((e) => setError(e.message));
  }, []);

  const completed = Object.keys(progress.done).length;
  const watched = Object.values(progress.watch).reduce((a, b) => a + b, 0);
  const p = profile || {};

  return (
    <div className="page wrap page-pad stack-lg">
      <h1 className="page-title">Account & activity</h1>
      <div className="account-grid">
        <section className="panel" aria-labelledby="profile-h">
          <div className="profile-head">
            <span className="avatar avatar-xl">{initials(p.full_name, user.email)}</span>
            <div><h2 id="profile-h">{p.full_name || "Student"}</h2><p className="muted">{user.email}</p></div>
          </div>
          <dl className="kv">
            <div><dt>Branch</dt><dd>{p.branch || "—"}</dd></div>
            <div><dt>Year</dt><dd>{p.year || "—"}</dd></div>
            <div><dt>PRN</dt><dd className="num">{p.prn || "—"}</dd></div>
            <div><dt>Email</dt><dd>{p.email_verified_at ? <span className="chip chip-ok">Verified</span> : <span className="chip chip-warn">Not verified</span>}</dd></div>
            <div><dt>Member since</dt><dd>{p.created_at ? new Date(p.created_at).toLocaleDateString(undefined, { dateStyle: "medium" }) : "—"}</dd></div>
            <div><dt>Logins</dt><dd className="num">{p.login_count ?? "—"}</dd></div>
          </dl>
        </section>
        <section className="panel" aria-labelledby="stats-h">
          <h2 id="stats-h">Progress</h2>
          <dl className="stat-tiles">
            <div><dt>Lectures completed</dt><dd className="num">{completed}</dd></div>
            <div><dt>Time watched</dt><dd className="num">{fmtLong(watched)}</dd></div>
          </dl>
          <ul className="mini-courses">
            {COURSES.map((c) => {
              const n = c.modules.reduce((k, m) => k + m.lectures.filter((v) => progress.done[v.key]).length, 0);
              const pct = Math.round((n / c.lectureCount) * 100);
              return <li key={c.id}><span className="mono">{c.code}</span><div className="progress"><span style={{ width: `${pct}%` }} /></div><span className="num muted">{pct}%</span></li>;
            })}
          </ul>
        </section>
      </div>

      <section className="panel" aria-labelledby="act-h">
        <div className="row-head"><h2 id="act-h">Recent activity</h2><span className="muted">Your last 60 actions</span></div>
        {error && <div className="alert alert-error" role="alert">{error}</div>}
        {!rows && !error && <p className="muted"><span className="spinner" aria-hidden="true" /> Loading activity…</p>}
        {rows && rows.length === 0 && <p className="muted">No activity yet. Open a lecture to get started.</p>}
        {rows && rows.length > 0 && (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>When</th><th>Action</th><th>Details</th></tr></thead>
              <tbody>{rows.map((r) => <tr key={r.id}><td className="num nowrap">{fmtTime(r.created_at)}</td><td className="nowrap">{EVENT_LABELS[r.event] || r.event}</td><td className="td-wrap">{describe(r)}</td></tr>)}</tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

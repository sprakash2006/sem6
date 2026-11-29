import { useEffect, useMemo, useState } from "react";
import { backend } from "../lib/backend";
import { useSession } from "../lib/session";
import { fmtLong } from "../data/catalog";
import { EVENT_LABELS, describe, fmtTime } from "./Account";
import NotFound from "./NotFound";

export default function Admin() {
  const { profile } = useSession();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("");

  const isAdmin = profile && profile.role === "admin";
  useEffect(() => { if (isAdmin) backend.adminOverview().then(setData).catch((e) => setError(e.message)); }, [isAdmin]);

  const users = useMemo(() => {
    if (!data) return [];
    const f = filter.trim().toLowerCase();
    return data.users.filter((u) => !f || `${u.full_name} ${u.email} ${u.prn} ${u.branch}`.toLowerCase().includes(f));
  }, [data, filter]);

  if (!isAdmin) return <NotFound />;

  return (
    <div className="page wrap page-pad stack-lg">
      <div className="row-head"><h1 className="page-title">Admin</h1>{data && <span className="muted num">{data.users.length} registered students</span>}</div>
      {error && <div className="alert alert-error" role="alert">{error}</div>}
      {!data && !error && <p className="muted"><span className="spinner" aria-hidden="true" /> Loading…</p>}
      {data && (
        <>
          <section className="panel" aria-labelledby="users-h">
            <div className="row-head">
              <h2 id="users-h">Students</h2>
              <input id="admin-filter" className="input input-sm" type="search" placeholder="Filter by name, email, PRN" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter students" />
            </div>
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>Name</th><th>Email</th><th>Branch · Year</th><th>Verified</th><th className="r">Logins</th><th className="r">Completed</th><th className="r">Watched</th><th>Last login</th></tr></thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td className="nowrap">{u.full_name}</td><td>{u.email}</td><td className="nowrap">{[u.branch, u.year].filter(Boolean).join(" · ") || "—"}</td>
                      <td>{u.email_verified_at ? <span className="chip chip-ok">Yes</span> : <span className="chip chip-warn">No</span>}</td>
                      <td className="r num">{u.login_count}</td><td className="r num">{u.completed_lectures}</td><td className="r num">{fmtLong(u.watch_seconds || 0)}</td>
                      <td className="num nowrap">{u.last_login_at ? fmtTime(u.last_login_at) : "—"}</td>
                    </tr>
                  ))}
                  {users.length === 0 && <tr><td colSpan={8} className="muted">No students match “{filter}”.</td></tr>}
                </tbody>
              </table>
            </div>
          </section>
          <section className="panel" aria-labelledby="log-h">
            <div className="row-head"><h2 id="log-h">Latest activity</h2><span className="muted">Last 100 events</span></div>
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>When</th><th>Student</th><th>Action</th><th>Details</th></tr></thead>
                <tbody>{data.activity.map((r) => (
                  <tr key={r.id}><td className="num nowrap">{fmtTime(r.created_at)}</td><td className="nowrap">{r.profiles ? r.profiles.email : "—"}</td><td className="nowrap">{EVENT_LABELS[r.event] || r.event}</td><td className="td-wrap">{describe(r)}</td></tr>
                ))}</tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  );
}

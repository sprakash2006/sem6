import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Icon from "../components/Icon";
import { ALL_LECTURES, courseById } from "../data/catalog";
import { useSession } from "../lib/session";

const norm = (s) => s.toLowerCase().normalize("NFKD").replace(/[^\w\s]/g, " ");

export default function Search() {
  const [params] = useSearchParams();
  const q = (params.get("q") || "").trim();
  const { progress } = useSession();

  const results = useMemo(() => {
    const terms = norm(q).split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return ALL_LECTURES.map((v) => {
      const c = courseById(v.courseId); const m = c.modules[v.mi];
      const hay = norm(`${v.title} ${m.title} ${m.code} ${c.title} ${c.code} ${v.channel}`);
      const title = norm(v.title);
      if (!terms.every((t) => hay.includes(t))) return null;
      const score = terms.reduce((s, t) => s + (title.includes(t) ? 2 : 1), 0);
      return { v, c, m, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score);
  }, [q]);

  const byCourse = results.reduce((acc, r) => { (acc[r.c.id] = acc[r.c.id] || []).push(r); return acc; }, {});

  return (
    <div className="page wrap stack-lg page-pad">
      <div>
        <h1 className="page-title">{q ? <>{results.length} {results.length === 1 ? "result" : "results"} for “{q}”</> : "Search lectures"}</h1>
        {!q && <p className="muted">Type a topic in the search bar, such as “RSA”, “k-means” or “histogram equalization”.</p>}
      </div>
      {q && results.length === 0 && (
        <div className="empty">
          <Icon name="search" size={28} />
          <h2>No lectures match “{q}”</h2>
          <p className="muted">Try a shorter or more general term, or check the spelling. Searches cover lecture titles, unit names and instructors.</p>
          <Link className="btn btn-secondary" to="/my-learning">Browse all courses</Link>
        </div>
      )}
      {Object.entries(byCourse).map(([cid, rows]) => (
        <section key={cid} aria-labelledby={`res-${cid}`}>
          <div className="row-head"><h2 id={`res-${cid}`}>{courseById(cid).title}</h2><span className="muted num">{rows.length}</span></div>
          <ul className="results">
            {rows.map(({ v, m }) => (
              <li key={v.key}>
                <Link to={`/learn/${v.courseId}/${v.mi}/${v.vi}`} className="result">
                  <Icon name={progress.done[v.key] ? "check" : "play"} size={14} className={progress.done[v.key] ? "lec-icon is-done" : "lec-icon"} />
                  <span className="result-main"><span className="result-title">{v.title}</span><span className="muted">{m.code} · {m.title} · Lecture {v.vi + 1}</span></span>
                  <span className="num muted">{v.duration}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

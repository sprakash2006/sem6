import { Fragment, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";
import { fmtLong } from "../data/catalog";

/** Small label explaining why a lecture is in the course. */
export function LectureTag({ lecture }) {
  if (lecture.tag === "cpp") {
    return <span className={`tag ${lecture.lang === "C++" ? "tag-cpp" : "tag-ref"}`}>{lecture.lang === "C++" ? "C++" : `${lecture.lang} reference`}</span>;
  }
  if (lecture.tag === "added") return <span className="tag tag-added">Syllabus gap</span>;
  if (lecture.tag === "optional") return <span className="tag">Optional</span>;
  return null;
}

/**
 * Course content accordion.
 * mode="outline": course landing page (lecture rows link into the player).
 * mode="player": learning sidebar (checkboxes, active row).
 */
export default function Curriculum({ course, done, mode = "outline", active, onToggle, openAll = false }) {
  const [open, setOpen] = useState(() => new Set([active ? active.moduleId : course.modules[0].id]));

  useEffect(() => {
    if (active) setOpen((s) => (s.has(active.moduleId) ? s : new Set([...s, active.moduleId])));
  }, [active]);

  useEffect(() => {
    if (openAll === true) setOpen(new Set(course.modules.map((m) => m.id)));
    if (openAll === false && mode === "outline") setOpen(new Set([course.modules[0].id]));
  }, [openAll, course, mode]);

  const toggle = (id) => setOpen((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });

  return (
    <div className={`curriculum curriculum-${mode}`}>
      {course.modules.map((m) => {
        const isOpen = open.has(m.id);
        const complete = m.lectures.filter((v) => done[v.key]).length;
        return (
          <section className="section" key={m.id}>
            <button type="button" className="section-head" aria-expanded={isOpen} onClick={() => toggle(m.id)}>
              <Icon name="down" className={`chev${isOpen ? " is-open" : ""}`} />
              <span className="section-title">
                <span className="section-code">Unit {m.mi + 1} · {m.code}</span>
                <span className="section-name">{m.title}</span>
              </span>
              <span className="section-meta">
                {mode === "player" ? <span className="num">{complete} / {m.lectures.length}</span> : <span className="num">{m.lectures.length} lectures</span>}
                <span className="num">{fmtLong(m.seconds)}</span>
              </span>
            </button>
            {isOpen && (
              <ol className="lectures">
                {m.lectures.map((v, i) => {
                  const isActive = active && active.key === v.key;
                  const isDone = !!done[v.key];
                  const firstCpp = v.tag === "cpp" && (i === 0 || m.lectures[i - 1].tag !== "cpp");
                  return (
                    <Fragment key={v.key}>
                    {firstCpp && (
                      <li className="lec-divider" aria-hidden="true"><span>Implement from scratch</span><span className="muted">after the theory above</span></li>
                    )}
                    <li className={`lec${isActive ? " is-active" : ""}${isDone ? " is-done" : ""}`} data-key={v.key}>
                      {mode === "player" ? (
                        <input type="checkbox" className="check" id={`done-${v.key}`} checked={isDone} onChange={(e) => onToggle(v, e.target.checked)} aria-label={`Mark lecture ${v.vi + 1} complete`} />
                      ) : (
                        <Icon name={isDone ? "check" : "play"} size={14} className={isDone ? "lec-icon is-done" : "lec-icon"} />
                      )}
                      <Link className="lec-link" to={`/learn/${course.id}/${m.mi}/${v.vi}`}>
                        <span className="lec-title"><span className="num lec-num">{v.vi + 1}.</span> {v.title}</span>
                        {(mode === "player" || v.tag) && (
                          <span className="lec-sub">
                            {mode === "player" && <><Icon name="play" size={10} /><span className="num">{v.duration || "Video"}</span></>}
                            <LectureTag lecture={v} />
                          </span>
                        )}
                      </Link>
                      {mode === "outline" && <span className="lec-dur num">{v.duration}</span>}
                    </li>
                    </Fragment>
                  );
                })}
              </ol>
            )}
          </section>
        );
      })}
    </div>
  );
}

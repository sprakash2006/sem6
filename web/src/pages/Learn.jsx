import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Player from "../components/Player";
import Curriculum from "../components/Curriculum";
import Icon from "../components/Icon";
import { Logo } from "../components/Header";
import { useSession } from "../lib/session";
import { backend } from "../lib/backend";
import { courseById, courseStats, flatLectures, resumePoint } from "../data/catalog";
import NotFound from "./NotFound";

function ProgressRing({ pct }) {
  const r = 15, c = 2 * Math.PI * r;
  return (
    <svg className="ring" width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="18" r={r} className="ring-track" />
      <circle cx="18" cy="18" r={r} className="ring-fill" strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} />
    </svg>
  );
}

function Notes({ lecture }) {
  const { user, log } = useSession();
  const [body, setBody] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | dirty | saving | saved | error
  const timer = useRef(null);
  const latest = useRef({ lecture, body });
  latest.current = { lecture, body };

  useEffect(() => {
    let alive = true;
    setStatus("loading"); setBody("");
    backend.getNote(lecture.key).then((n) => { if (alive) { setBody((n && n.body) || ""); setStatus("idle"); } }).catch(() => alive && setStatus("idle"));
    return () => { alive = false; };
  }, [lecture.key]);

  const save = useCallback(async () => {
    const { lecture: l, body: b } = latest.current;
    setStatus("saving");
    try { await backend.saveNote(user.id, l, b); setStatus("saved"); log("note_saved", { courseId: l.courseId, moduleId: l.moduleId, videoId: l.videoId, length: b.length }); }
    catch { setStatus("error"); }
  }, [user, log]);

  const onChange = (e) => {
    setBody(e.target.value); setStatus("dirty");
    clearTimeout(timer.current);
    timer.current = setTimeout(save, 1200);
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  const label = { loading: "Loading…", dirty: "Unsaved changes", saving: "Saving…", saved: "Saved", error: "Couldn't save. Check your connection.", idle: "" }[status];

  return (
    <div className="notes">
      <label htmlFor="lecture-note" className="notes-label">Your notes for this lecture</label>
      <textarea id="lecture-note" className="input notes-input" rows={8} value={body} onChange={onChange} disabled={status === "loading"}
        placeholder="Write formulas, definitions and points to revise. Notes save automatically and only you can see them." />
      <span className={`notes-status${status === "error" ? " is-error" : ""}`} role="status">{label}</span>
    </div>
  );
}

export default function Learn() {
  const { courseId, mi, vi } = useParams();
  const course = courseById(courseId);
  const navigate = useNavigate();
  const { progress, progressReady, setComplete, setLast, addWatch, log } = useSession();
  const [autoplay, setAutoplay] = useState(() => { try { return localStorage.getItem("esa.autoplay") !== "false"; } catch { return true; } });
  const [tab, setTab] = useState("overview");
  const [railOpen, setRailOpen] = useState(false);
  const userNavigated = useRef(false);

  const lecture = useMemo(() => {
    if (!course) return null;
    const m = course.modules[Number(mi)];
    return (m && m.lectures[Number(vi)]) || null;
  }, [course, mi, vi]);

  // /learn/:courseId with no lecture → resume.
  useEffect(() => {
    if (course && !lecture && progressReady) {
      const r = resumePoint(course, progress);
      navigate(`/learn/${course.id}/${r.mi}/${r.vi}`, { replace: true });
    }
  }, [course, lecture, progressReady, progress, navigate]);

  useEffect(() => {
    if (!lecture) return;
    setLast(lecture.courseId, lecture.mi, lecture.vi);
    log("lecture_opened", { courseId: lecture.courseId, moduleId: lecture.moduleId, videoId: lecture.videoId, title: lecture.title });
    setRailOpen(false);
  }, [lecture, setLast, log]);

  // Keep the active row visible in the sidebar.
  useEffect(() => {
    if (!lecture) return;
    const row = document.querySelector(`.rail [data-key="${CSS.escape(lecture.key)}"]`);
    if (row && row.scrollIntoViewIfNeeded) row.scrollIntoViewIfNeeded(false);
    else if (row) row.scrollIntoView({ block: "nearest" });
  }, [lecture]);

  const flat = useMemo(() => (course ? flatLectures(course) : []), [course]);
  const idx = lecture ? flat.findIndex((v) => v.key === lecture.key) : -1;
  const prev = idx > 0 ? flat[idx - 1] : null;
  const next = idx >= 0 && idx < flat.length - 1 ? flat[idx + 1] : null;
  const go = (l) => { userNavigated.current = true; navigate(`/learn/${course.id}/${l.mi}/${l.vi}`); };

  const onEnded = useCallback(() => {
    if (!lecture) return;
    log("video_ended", { courseId: lecture.courseId, moduleId: lecture.moduleId, videoId: lecture.videoId });
    if (!progress.done[lecture.key]) setComplete(lecture, true, "video_ended");
    if (autoplay && next) navigate(`/learn/${course.id}/${next.mi}/${next.vi}`);
  }, [lecture, log, progress.done, setComplete, autoplay, next, navigate, course]);

  const onState = useCallback((s) => {
    if (lecture) log(s === "play" ? "video_play" : "video_pause", { courseId: lecture.courseId, moduleId: lecture.moduleId, videoId: lecture.videoId });
  }, [lecture, log]);

  const onWatched = useCallback((sec) => { if (lecture) addWatch(lecture, sec); }, [lecture, addWatch]);

  if (!course) return <NotFound />;
  if (!lecture) return <div className="loading-screen"><span className="spinner" aria-hidden="true" />Loading lecture…</div>;

  const s = courseStats(course, progress.done);
  const isDone = !!progress.done[lecture.key];
  const m = course.modules[lecture.mi];
  const toggleAutoplay = (e) => { setAutoplay(e.target.checked); try { localStorage.setItem("esa.autoplay", String(e.target.checked)); } catch { /* ignore */ } };

  return (
    <div className="learn">
      <header className="learn-top">
        <Logo />
        <span className="learn-divider" aria-hidden="true" />
        <Link className="learn-course" to={`/course/${course.id}`}>{course.title}</Link>
        <div className="learn-progress" title={`${s.complete} of ${s.total} lectures complete`}>
          <ProgressRing pct={s.pct} />
          <span><b className="num">{s.pct}%</b> <span className="hide-sm">complete</span></span>
        </div>
        <button type="button" className="btn btn-ghost-dark rail-toggle" onClick={() => setRailOpen((o) => !o)} aria-expanded={railOpen} aria-controls="course-rail">
          <Icon name={railOpen ? "close" : "list"} />Content
        </button>
      </header>

      <div className="learn-body">
        <main className="stage">
          <Player videoId={lecture.videoId} autoplay={userNavigated.current || false} onEnded={onEnded} onState={onState} onWatched={onWatched} />

          <div className="stage-bar">
            <button type="button" className="btn btn-secondary btn-sm" disabled={!prev} onClick={() => prev && go(prev)}><Icon name="back" />Previous</button>
            <button type="button" className={`btn btn-sm ${isDone ? "btn-done" : "btn-secondary"}`} aria-pressed={isDone} onClick={() => setComplete(lecture, !isDone)}>
              <Icon name="check" />{isDone ? "Completed" : "Mark as complete"}
            </button>
            <button type="button" className="btn btn-primary btn-sm" disabled={!next} onClick={() => next && go(next)}>Next lecture<Icon name="next" /></button>
            <label className="toggle" htmlFor="autoplay"><input id="autoplay" type="checkbox" checked={autoplay} onChange={toggleAutoplay} />Autoplay</label>
          </div>

          <div className="tabs" role="tablist" aria-label="Lecture details">
            <button role="tab" id="tab-overview" aria-selected={tab === "overview"} aria-controls="panel-overview" onClick={() => setTab("overview")}>Overview</button>
            <button role="tab" id="tab-notes" aria-selected={tab === "notes"} aria-controls="panel-notes" onClick={() => setTab("notes")}>Notes</button>
          </div>

          <div className="tab-panel">
            {tab === "overview" ? (
              <section id="panel-overview" role="tabpanel" aria-labelledby="tab-overview" className="overview">
                <p className="eyebrow">{m.code} · Unit {m.mi + 1}: {m.title}</p>
                <h1 className="lecture-title">{lecture.title}</h1>
                <dl className="overview-facts">
                  <div><dt>Lecture</dt><dd className="num">{lecture.vi + 1} of {m.lectures.length}</dd></div>
                  <div><dt>Length</dt><dd className="num">{lecture.duration || "—"}</dd></div>
                  <div><dt>Instructor</dt><dd>{lecture.channel || "—"}</dd></div>
                  <div><dt>Status</dt><dd>{isDone ? <span className="chip chip-ok">Completed</span> : <span className="chip">In progress</span>}</dd></div>
                </dl>
                {lecture.tag === "cpp" && (
                  <div className="lecture-why"><b>Implementation lecture · {lecture.algorithm}</b>
                    <span className="muted">{lecture.lang === "C++" ? "Code this algorithm from scratch in C++ after finishing its theory lectures above." : `No good C++ walkthrough exists for this algorithm, so this ${lecture.lang} version shows the logic to port to C++ yourself.`} {lecture.note}</span>
                  </div>
                )}
                {(lecture.tag === "added" || lecture.tag === "optional") && lecture.note && (
                  <div className="lecture-why"><b>{lecture.tag === "added" ? "Added to cover a syllabus gap" : "Optional · beyond the core syllabus"}</b><span className="muted">{lecture.note}</span></div>
                )}
                {next && <p className="muted">Up next: <button type="button" className="link-btn" onClick={() => go(next)}>{next.title}</button></p>}
              </section>
            ) : (
              <section id="panel-notes" role="tabpanel" aria-labelledby="tab-notes"><Notes lecture={lecture} /></section>
            )}
          </div>
        </main>

        <aside id="course-rail" className={`rail${railOpen ? " is-open" : ""}`} aria-label="Course content">
          <div className="rail-head"><h2>Course content</h2><span className="muted num">{s.complete}/{s.total}</span></div>
          <div className="rail-scroll">
            <Curriculum course={course} done={progress.done} mode="player" active={lecture} onToggle={(v, val) => setComplete(v, val)} />
          </div>
        </aside>
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import { courseStats, fmtLong } from "../data/catalog";

// Line illustrations drawn for each subject (white on the course colour).
const SUBJECT_ART = {
  // Neural network: three layers of nodes and their connections.
  aiml: (
    <g>
      {[[20, 30], [20, 60], [20, 90]].flatMap(([x1, y1]) => [[60, 22], [60, 48], [60, 74], [60, 100]].map(([x2, y2]) => <line key={`${x1}${y1}${x2}${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} />))}
      {[[60, 22], [60, 48], [60, 74], [60, 100]].flatMap(([x1, y1]) => [[100, 45], [100, 77]].map(([x2, y2]) => <line key={`${x1}${y1}${x2}${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} />))}
      {[[20, 30], [20, 60], [20, 90], [60, 22], [60, 48], [60, 74], [60, 100], [100, 45], [100, 77]].map(([cx, cy]) => <circle key={`${cx}${cy}`} cx={cx} cy={cy} r="7" className="fill" />)}
    </g>
  ),
  // Padlock over a key-exchange line.
  cns: (
    <g>
      <rect x="30" y="52" width="60" height="50" rx="8" />
      <path d="M42 52V38a18 18 0 0 1 36 0v14" />
      <circle cx="60" cy="72" r="6" className="fill" />
      <path d="M60 78v10" />
      <path d="M8 112h104" strokeDasharray="4 6" />
    </g>
  ),
  // Sparkles: generation.
  genai: (
    <g>
      <path d="M58 14c3 22 10 29 32 32-22 3-29 10-32 32-3-22-10-29-32-32 22-3 29-10 32-32z" />
      <path d="M92 70c2 11 6 15 17 17-11 2-15 6-17 17-2-11-6-15-17-17 11-2 15-6 17-17z" />
      <path d="M26 82c1.5 8 4.5 11 12 12.5-7.5 1.5-10.5 4.5-12 12.5-1.5-8-4.5-11-12-12.5 7.5-1.5 10.5-4.5 12-12.5z" />
    </g>
  ),
  // Pixel grid with a highlighted region: an image being processed.
  ip: (
    <g>
      <rect x="14" y="14" width="92" height="92" rx="6" />
      {[37, 60, 83].map((p) => <line key={`v${p}`} x1={p} y1="14" x2={p} y2="106" />)}
      {[37, 60, 83].map((p) => <line key={`h${p}`} x1="14" y1={p} x2="106" y2={p} />)}
      <rect x="37" y="37" width="46" height="46" className="fill soft" />
      <path d="M14 90l26-26 18 18 16-14 32 28" strokeWidth="4" />
    </g>
  ),
};

export function Thumb({ course, large = false }) {
  return (
    <div className={`thumb t-${course.id}${large ? " thumb-lg" : ""}`} aria-hidden="true">
      <span className="thumb-meta">{course.modules.length} units · {fmtLong(course.seconds)}</span>
      <svg className="thumb-art" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">{SUBJECT_ART[course.id]}</svg>
      <span className="thumb-code">{course.code}</span>
      <span className="thumb-units">{course.modules.map((m) => <i key={m.id} />)}</span>
    </div>
  );
}

export function Progress({ pct, label }) {
  return (
    <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label || `${pct}% complete`}>
      <span style={{ width: `${pct}%` }} />
    </div>
  );
}

export default function CourseCard({ course, done }) {
  const s = courseStats(course, done);
  const lead = course.instructors.slice(0, 2).map((i) => i.name).join(", ");
  return (
    <Link to={`/course/${course.id}`} className="card">
      <Thumb course={course} />
      <div className="card-body">
        <h3 className="card-title">{course.title}</h3>
        <p className="card-by">{lead}{course.instructors.length > 2 ? ` +${course.instructors.length - 2} more` : ""}</p>
        <p className="card-facts">{course.lectureCount} lectures · {fmtLong(course.seconds)} total</p>
        <div className="card-foot">
          <Progress pct={s.pct} />
          <div className="card-foot-row"><span>{s.complete ? `${s.pct}% complete` : "Not started"}</span><span className="num">{s.complete}/{s.total}</span></div>
        </div>
      </div>
    </Link>
  );
}

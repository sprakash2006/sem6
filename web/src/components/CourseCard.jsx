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
  // Transformer generating the next token: input tokens attend to the new output token.
  genai: (
    <g transform="translate(0 7)">
      {/* attention from each input token to the token being generated */}
      {[[17, 3], [43, 2.25], [69, 1.5], [95, 3]].map(([x, w]) => (
        <path key={x} d={`M${x} 90 C ${x} 62, 99 64, 99 40`} strokeWidth={w} strokeOpacity={0.35 + w / 6} />
      ))}
      {/* input tokens */}
      {[8, 34, 60, 86].map((x) => <rect key={x} x={x} y="90" width="18" height="16" rx="4" className="fill" />)}
      {/* already generated tokens */}
      <rect x="8" y="22" width="18" height="16" rx="4" className="fill" />
      <rect x="34" y="22" width="18" height="16" rx="4" className="fill" />
      <rect x="60" y="22" width="18" height="16" rx="4" className="fill" />
      {/* next token, being generated */}
      <rect x="88" y="22" width="22" height="18" rx="5" className="fill soft" strokeDasharray="4 4" style={{ stroke: "currentColor" }} />
      <path d="M99 4c1 5.5 3 7.5 8.5 8.5-5.5 1-7.5 3-8.5 8.5-1-5.5-3-7.5-8.5-8.5 5.5-1 7.5-3 8.5-8.5z" className="fill" />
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
  // Architecture diagram: load balancer fanning out to servers that share a database.
  hld: (
    <g>
      <rect x="42" y="10" width="36" height="18" rx="4" className="fill" />
      {[22, 60, 98].map((x) => <path key={`a${x}`} d={`M60 28 L${x} 50`} />)}
      {[10, 48, 86].map((x) => <rect key={x} x={x} y="50" width="24" height="20" rx="4" />)}
      {[22, 60, 98].map((x) => <path key={`b${x}`} d={`M${x} 70 L60 86`} />)}
      <ellipse cx="60" cy="90" rx="20" ry="6" className="fill" />
      <path d="M40 90v16c0 3.3 9 6 20 6s20-2.7 20-6V90" />
    </g>
  ),
};

export function Thumb({ course, large = false }) {
  return (
    <div className={`thumb t-${course.id}${large ? " thumb-lg" : ""}`} aria-hidden="true">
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
  return (
    <Link to={`/course/${course.id}`} className="card">
      <Thumb course={course} />
      <div className="card-body">
        <h3 className="card-title">{course.title}</h3>
        <p className="card-facts">{fmtLong(course.seconds)} total</p>
        <div className="card-foot">
          <Progress pct={s.pct} />
          <div className="card-foot-row"><span>{s.complete ? `${s.pct}% complete` : "Not started"}</span><span className="num">{s.complete}/{s.total}</span></div>
        </div>
      </div>
    </Link>
  );
}

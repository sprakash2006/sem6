import { Link } from "react-router-dom";
import CourseCard, { Progress, Thumb } from "../components/CourseCard";
import Icon from "../components/Icon";
import { useSession } from "../lib/session";
import { COURSES, TOTALS, courseStats, fmtLong, resumePoint } from "../data/catalog";

export default function Home() {
  const { user, profile, progress } = useSession();
  const first = ((profile && profile.full_name) || user.email.split("@")[0]).split(/[\s.]+/)[0];
  const name = first.charAt(0).toUpperCase() + first.slice(1);
  const started = COURSES.filter((c) => progress.last[c.id] || courseStats(c, progress.done).complete > 0);
  const completeAll = COURSES.reduce((n, c) => n + courseStats(c, progress.done).complete, 0);
  const watched = Object.values(progress.watch).reduce((a, b) => a + b, 0);

  return (
    <div className="page">
      <section className="welcome">
        <div className="wrap welcome-inner">
          <div>
            <h1>Welcome back, {name}</h1>
            <p>{completeAll ? "Keep the momentum going. Your exams cover every unit below." : "Start with any course. Each one follows your syllabus unit by unit."}</p>
          </div>
          <dl className="welcome-stats">
            <div><dt>Lectures completed</dt><dd className="num">{completeAll}<span>/{TOTALS.lectures}</span></dd></div>
            <div><dt>Time watched</dt><dd className="num">{fmtLong(watched)}</dd></div>
            <div><dt>Courses started</dt><dd className="num">{started.length}<span>/{TOTALS.courses}</span></dd></div>
          </dl>
        </div>
      </section>

      <div className="wrap stack-lg">
        {started.length > 0 && (
          <section aria-labelledby="continue-h">
            <div className="row-head"><h2 id="continue-h">Continue learning</h2></div>
            <div className="continue-grid">
              {started.map((c) => {
                const lec = resumePoint(c, progress);
                const s = courseStats(c, progress.done);
                return (
                  <Link key={c.id} to={`/learn/${c.id}/${lec.mi}/${lec.vi}`} className="continue">
                    <div className="continue-thumb"><Thumb course={c} /><span className="continue-play"><Icon name="play" size={18} /></span></div>
                    <div className="continue-body">
                      <span className="eyebrow">{c.code} · Unit {lec.mi + 1}</span>
                      <span className="continue-title">{lec.title}</span>
                      <span className="continue-sub">Lecture {lec.vi + 1} · {lec.duration}</span>
                      <Progress pct={s.pct} />
                      <span className="continue-sub num">{s.pct}% of course complete</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        <section aria-labelledby="all-h">
          <div className="row-head">
            <h2 id="all-h">All courses</h2>
            <span className="muted num">{TOTALS.courses} courses · {TOTALS.modules} units · {TOTALS.lectures} lectures</span>
          </div>
          <div className="course-grid">
            {COURSES.map((c) => <CourseCard key={c.id} course={c} done={progress.done} />)}
          </div>
        </section>
      </div>
    </div>
  );
}

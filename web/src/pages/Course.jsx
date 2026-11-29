import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Curriculum from "../components/Curriculum";
import { Progress, Thumb } from "../components/CourseCard";
import Icon from "../components/Icon";
import { useSession } from "../lib/session";
import { courseById, courseStats, fmtLong, resumePoint } from "../data/catalog";
import NotFound from "./NotFound";

export default function Course() {
  const { courseId } = useParams();
  const course = courseById(courseId);
  const { progress, log } = useSession();
  const [openAll, setOpenAll] = useState(null);
  const [showAllInstructors, setShowAllInstructors] = useState(false);

  useEffect(() => { if (course) log("course_viewed", { courseId: course.id }); }, [course, log]);
  if (!course) return <NotFound />;

  const s = courseStats(course, progress.done);
  const lec = resumePoint(course, progress);
  const ctaLabel = s.complete ? "Continue learning" : "Start course";
  const instructors = showAllInstructors ? course.instructors : course.instructors.slice(0, 6);

  return (
    <div className="page">
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">My learning</Link><Icon name="caret" size={12} /><span>{course.code}</span></nav>
            <h1>{course.title}</h1>
            <p className="hero-sub">{course.summary}</p>
            <ul className="hero-facts">
              <li><Icon name="list" />{course.modules.length} units · {course.lectureCount} lectures</li>
              <li><Icon name="clock" />{fmtLong(course.seconds)} total length</li>
              <li><Icon name="user" />{course.instructors.length} YouTube instructors</li>
            </ul>
          </div>
        </div>
      </section>

      <div className="wrap course-layout">
        <aside className="buybox" aria-label="Your progress">
          <Thumb course={course} large />
          <div className="buybox-body">
            <div className="buybox-progress">
              <div className="between"><b className="num">{s.pct}% complete</b><span className="muted num">{s.complete}/{s.total} lectures</span></div>
              <Progress pct={s.pct} />
            </div>
            <Link className="btn btn-primary btn-block btn-lg" to={`/learn/${course.id}/${lec.mi}/${lec.vi}`}>{ctaLabel}</Link>
            <div className="buybox-next">
              <span className="eyebrow">{s.complete ? "Up next" : "First lecture"} · Unit {lec.mi + 1}</span>
              <span>{lec.title}</span>
            </div>
            <ul className="buybox-includes">
              <li><Icon name="play" size={14} />{fmtLong(course.seconds)} of on-demand video</li>
              <li><Icon name="check" size={14} />Progress saved to your account</li>
              <li><Icon name="note" size={14} />Private notes on every lecture</li>
            </ul>
          </div>
        </aside>

        <div className="course-main">
          <section className="learn-box" aria-labelledby="learn-h">
            <h2 id="learn-h">What you'll learn</h2>
            <ul>{course.outcomes.map((o) => <li key={o}><Icon name="check" />{o}</li>)}</ul>
          </section>

          <section aria-labelledby="content-h">
            <div className="row-head">
              <h2 id="content-h">Course content</h2>
            </div>
            <div className="content-bar">
              <span className="muted num">{course.modules.length} units · {course.lectureCount} lectures · {fmtLong(course.seconds)} total length</span>
              <button type="button" className="link-btn" onClick={() => setOpenAll((o) => !o)}>{openAll ? "Collapse all units" : "Expand all units"}</button>
            </div>
            <Curriculum course={course} done={progress.done} mode="outline" openAll={openAll} />
          </section>

          <section aria-labelledby="inst-h">
            <h2 id="inst-h">Instructors</h2>
            <p className="muted">Lectures in this course come from these YouTube channels.</p>
            <ul className="instructors">
              {instructors.map((i) => (
                <li key={i.name}><span className="avatar">{i.name.slice(0, 1).toUpperCase()}</span><span><b>{i.name}</b><span className="muted num">{i.count} {i.count === 1 ? "lecture" : "lectures"}</span></span></li>
              ))}
            </ul>
            {course.instructors.length > 6 && (
              <button type="button" className="btn btn-secondary" onClick={() => setShowAllInstructors((v) => !v)}>
                {showAllInstructors ? "Show fewer" : `Show all ${course.instructors.length} instructors`}
              </button>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

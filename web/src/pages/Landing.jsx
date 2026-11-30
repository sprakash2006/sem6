import { Link } from "react-router-dom";
import { Thumb } from "../components/CourseCard";
import Icon from "../components/Icon";
import { useSession } from "../lib/session";
import { COURSES } from "../data/catalog";

const STEPS = [
  { icon: "user", title: "Create a free account", text: "Sign up with any email address and confirm it with a 6-digit code." },
  { icon: "list", title: "Pick a course", text: "Every course follows the syllabus unit by unit, with exam-style numericals where they matter." },
  { icon: "check", title: "Track your progress", text: "Mark lectures done, pick up where you left off and keep private notes on every lecture." },
];

/** Public home page, shown to everyone whether or not they're signed in. */
export default function Landing() {
  const { user } = useSession();
  const signedIn = Boolean(user);

  return (
    <div className="page">
      <section className="hero landing-hero">
        <div className="wrap landing-hero-inner">
          <div className="landing-copy">
            <span className="eyebrow landing-eyebrow">Free · Syllabus-mapped · Exam-focused</span>
            <h1>Prepare for your end-semester exams, one unit at a time.</h1>
            <p className="hero-sub">Hand-picked YouTube lectures organised into complete courses, with progress tracking and notes, so you always know what to watch next.</p>
            <div className="landing-ctas">
              {signedIn ? (
                <Link className="btn btn-primary btn-lg" to="/my-learning">Go to My learning</Link>
              ) : (
                <>
                  <Link className="btn btn-primary btn-lg" to="/register">Create a free account</Link>
                  <Link className="btn btn-ghost-dark btn-lg" to="/login">Log in</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="wrap stack-lg landing-body">
        <section aria-labelledby="courses-h">
          <div className="row-head">
            <h2 id="courses-h">Courses</h2>
          </div>
          <div className="course-grid">
            {COURSES.map((c) => (
              <Link key={c.id} to={signedIn ? `/course/${c.id}` : "/register"} className="card">
                <Thumb course={c} />
                <div className="card-body">
                  <h3 className="card-title">{c.title}</h3>
                  <p className="card-summary">{c.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section aria-labelledby="how-h">
          <h2 id="how-h" className="landing-h2">How it works</h2>
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className="step">
                <span className="step-icon"><Icon name={s.icon} size={18} /></span>
                <span className="eyebrow">Step {i + 1}</span>
                <h3>{s.title}</h3>
                <p className="muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="landing-cta" aria-labelledby="cta-h">
          <div>
            <h2 id="cta-h">{signedIn ? "Pick up where you left off" : "Start preparing today. It's free."}</h2>
            <p className="muted">{signedIn ? "Your progress and notes are saved to your account." : "All courses, progress tracking and notes are free with an account."}</p>
          </div>
          <Link className="btn btn-primary btn-lg" to={signedIn ? "/my-learning" : "/register"}>{signedIn ? "Go to My learning" : "Create a free account"}</Link>
        </section>
      </div>
    </div>
  );
}

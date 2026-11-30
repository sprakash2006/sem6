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

const FEATURES = [
  { icon: "layers", tone: "blue", title: "Syllabus-mapped units", text: "Lectures are grouped into the same units as your syllabus, so you revise in the order you'll be examined." },
  { icon: "target", tone: "violet", title: "Hand-picked lectures", text: "Curated from the best YouTube teachers, with exam numericals flagged where they matter most." },
  { icon: "check", tone: "green", title: "Progress tracking", text: "Tick off lectures as you go and see how far through each course you are at a glance." },
  { icon: "note", tone: "amber", title: "Private notes", text: "Keep your own notes next to every lecture. They're saved to your account, visible only to you." },
  { icon: "resume", tone: "rose", title: "Resume where you left off", text: "Come back the night before the exam and jump straight to the next lecture you haven't watched." },
  { icon: "device", tone: "teal", title: "Works on any device", text: "Phone, tablet or laptop, in light or dark mode. Your progress follows you everywhere." },
];

const WHILE_STUDYING = [
  "Follow each subject unit by unit",
  "Mark lectures done as you watch",
  "Write notes beside every lecture",
  "Search across every course",
  "Switch between subjects freely",
];

const BEFORE_EXAM = [
  "See which units you haven't finished",
  "Jump back to the next unwatched lecture",
  "Revisit your notes for quick revision",
  "Focus on exam-style numericals",
  "Check the learning outcomes per course",
];

/** Public home page, shown to everyone whether or not they're signed in. */
export default function Landing() {
  const { user } = useSession();
  const signedIn = Boolean(user);
  const start = signedIn ? "/my-learning" : "/register";

  return (
    <div className="page lp">
      {/* ---------- Hero ---------- */}
      <section className="lp-hero">
        <div className="lp-glow" aria-hidden="true">
          <span className="g1" /><span className="g2" /><span className="g3" /><span className="g4" />
        </div>
        <div className="wrap lp-hero-inner">
          <span className="lp-pill"><i className="lp-dot" /><Icon name="shield" size={13} /> Free for every student, forever</span>
          <h1 className="lp-title">
            Your End-Sem Prep,<br />
            <span className="lp-grad">Sorted Unit by Unit</span>
          </h1>
          <p className="lp-sub">Hand-picked YouTube lectures organised into complete, syllabus-mapped courses, with progress tracking and notes, so you always know what to watch next.</p>
          <div className="lp-ctas">
            <Link className="btn btn-primary btn-lg lp-btn" to={start}>
              {signedIn ? "Go to My learning" : "Start free"} <Icon name="arrow" size={16} />
            </Link>
            {!signedIn && <Link className="btn btn-lg lp-btn lp-btn-outline" to="/login">Log in</Link>}
          </div>
          <ul className="lp-ticks">
            <li><Icon name="check" size={14} /> No fees, no ads</li>
            <li><Icon name="check" size={14} /> Any email works</li>
            <li><Icon name="check" size={14} /> Notes and progress saved</li>
          </ul>
        </div>
        <svg className="lp-wave" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 40 H340 l18 -26 l18 40 l14 -14 H760 l18 -30 l18 44 l14 -14 H1200" />
        </svg>
      </section>

      {/* ---------- Subject strip ---------- */}
      <div className="lp-strip">
        <ul className="wrap lp-strip-inner">
          {COURSES.map((c) => (
            <li key={c.id}><i className={`lp-swatch t-${c.id}`} />{c.title}</li>
          ))}
        </ul>
      </div>

      {/* ---------- How it works ---------- */}
      <section className="lp-section lp-sunken" aria-labelledby="how-h">
        <div className="wrap">
          <header className="lp-head">
            <span className="lp-kicker">How it works</span>
            <h2 id="how-h">From "where do I start?" to exam-ready, one unit at a time</h2>
          </header>
          <ol className="lp-steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className="lp-step">
                <span className="lp-step-icon"><Icon name={s.icon} size={18} /><b>{i + 1}</b></span>
                <h3>{s.title}</h3>
                <p className="muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Features ---------- */}
      <section className="lp-section" aria-labelledby="feat-h">
        <div className="wrap">
          <header className="lp-head">
            <span className="lp-kicker">Features</span>
            <h2 id="feat-h">Everything you need to prepare for end-sems</h2>
            <p className="muted">Built for the weeks before your exams. No clutter, no paywalls, nothing between you and the lecture.</p>
          </header>
          <div className="lp-features">
            {FEATURES.map((f) => (
              <article key={f.title} className="lp-feature">
                <span className={`lp-ficon tone-${f.tone}`}><Icon name={f.icon} size={18} /></span>
                <h3>{f.title}</h3>
                <p className="muted">{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Courses ---------- */}
      <section className="lp-section lp-sunken" aria-labelledby="courses-h">
        <div className="wrap">
          <header className="lp-head">
            <span className="lp-kicker">Courses</span>
            <h2 id="courses-h">Pick a subject and start watching</h2>
          </header>
          <div className="course-grid lp-courses">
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
        </div>
      </section>

      {/* ---------- Stats band ---------- */}
      <section className="lp-band" aria-label="At a glance">
        <dl className="wrap lp-band-inner">
          <div><dt>Subjects</dt><dd>{COURSES.length}</dd></div>
          <div><dt>To use</dt><dd>Free</dd></div>
          <div><dt>Ads on the player</dt><dd>0</dd></div>
          <div><dt>Any device</dt><dd>24/7</dd></div>
        </dl>
      </section>

      {/* ---------- Two audiences ---------- */}
      <section className="lp-section" aria-label="What you can do">
        <div className="wrap lp-duo">
          <article className="lp-duo-card">
            <span className="lp-kicker">While you study</span>
            <h3>Stay on track all semester</h3>
            <ul className="lp-checks">{WHILE_STUDYING.map((t) => <li key={t}><Icon name="check" size={14} />{t}</li>)}</ul>
            <Link className="btn btn-primary lp-btn" to={start}>{signedIn ? "Go to My learning" : "Create a free account"}</Link>
          </article>
          <article className="lp-duo-card lp-duo-alt">
            <span className="lp-kicker">Before the exam</span>
            <h3>Revise exactly what's left</h3>
            <ul className="lp-checks">{BEFORE_EXAM.map((t) => <li key={t}><Icon name="check" size={14} />{t}</li>)}</ul>
            <Link className="btn lp-btn lp-btn-outline" to={signedIn ? "/my-learning" : "/login"}>{signedIn ? "Pick up where you left off" : "Log in"}</Link>
          </article>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="lp-section lp-sunken" aria-labelledby="cta-h">
        <div className="wrap lp-final">
          <h2 id="cta-h">{signedIn ? "Pick up where you left off" : "Ready to start preparing?"}</h2>
          <p className="muted">{signedIn ? "Your progress and notes are saved to your account." : "All courses, progress tracking and notes are free with an account."}</p>
          <Link className="btn btn-primary btn-lg lp-btn" to={start}>
            {signedIn ? "Go to My learning" : "Create a free account"} <Icon name="arrow" size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}

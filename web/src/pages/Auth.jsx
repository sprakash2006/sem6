import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { Logo } from "../components/Header";
import Icon from "../components/Icon";
import { backend } from "../lib/backend";
import { DEMO_MODE, isVitEmail } from "../lib/supabase";
import { TOTALS, fmtLong } from "../data/catalog";

function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="auth">
      <aside className="auth-aside">
        <Logo />
        <div className="auth-pitch">
          <h2>Prepare for your end-semester exams, one unit at a time.</h2>
          <p>Every unit of AIML, Cryptography & Network Security, Generative AI and Image Processing, organised into courses with progress tracking.</p>
          <dl className="auth-stats">
            <div><dt>Courses</dt><dd className="num">{TOTALS.courses}</dd></div>
            <div><dt>Lectures</dt><dd className="num">{TOTALS.lectures}</dd></div>
            <div><dt>Of video</dt><dd className="num">{fmtLong(TOTALS.seconds)}</dd></div>
          </dl>
        </div>
        <p className="auth-note">For students of VIT with an @vit.edu email.</p>
      </aside>
      <main className="auth-main">
        <div className="auth-card">
          <div className="auth-mobile-logo"><Logo /></div>
          <h1>{title}</h1>
          {subtitle && <p className="auth-sub">{subtitle}</p>}
          {DEMO_MODE && <p className="demo-note">Preview mode: accounts stay in this browser and the email code is always 123456.</p>}
          {children}
        </div>
      </main>
    </div>
  );
}

function Field({ id, label, hint, error, children }) {
  return (
    <div className={`field${error ? " has-error" : ""}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error ? <p className="field-error" id={`${id}-error`}>{error}</p> : hint ? <p className="field-hint" id={`${id}-hint`}>{hint}</p> : null}
    </div>
  );
}

function PasswordInput({ id, value, onChange, autoComplete, invalid, describedBy }) {
  const [show, setShow] = useState(false);
  return (
    <div className="input-wrap">
      <input id={id} className="input" type={show ? "text" : "password"} value={value} onChange={onChange} autoComplete={autoComplete} aria-invalid={invalid || undefined} aria-describedby={describedBy} required minLength={8} />
      <button type="button" className="input-action" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show}>
        <Icon name="eye" />
      </button>
    </div>
  );
}

const emailError = (email, touched) => {
  if (!touched || !email) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return "Enter a valid email address.";
  if (!isVitEmail(email)) return "Use your college email ending in @vit.edu.";
  return null;
};

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState(null);
  const [needsVerify, setNeedsVerify] = useState(false);
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const eErr = emailError(email, touched);

  const submit = async (e) => {
    e.preventDefault();
    setTouched(true); setError(null); setNeedsVerify(false);
    if (!isVitEmail(email)) return;
    setBusy(true);
    try {
      await backend.signIn(email, password);
      await backend.recordLogin();
      const u = await backend.getUser();
      if (u) backend.logEvent(u.id, "login", { method: "password" }).catch(() => {});
      navigate((location.state && location.state.from) || "/", { replace: true });
    } catch (err) {
      if (err.code === "email_not_confirmed") setNeedsVerify(true);
      setError(err.message);
    } finally { setBusy(false); }
  };

  const goVerify = async () => {
    try { await backend.resendOtp(email.trim().toLowerCase()); } catch { /* the verify page lets them resend */ }
    navigate(`/verify?email=${encodeURIComponent(email.trim().toLowerCase())}`);
  };

  return (
    <AuthLayout title="Log in to your account" subtitle="Welcome back. Pick up where you left off.">
      <form className="form" onSubmit={submit} noValidate>
        {error && (
          <div className="alert alert-error" role="alert">
            <span>{error}</span>
            {needsVerify && <button type="button" className="link-btn" onClick={goVerify}>Send a new code and verify</button>}
          </div>
        )}
        <Field id="login-email" label="College email" error={eErr}>
          <input id="login-email" className="input" type="email" inputMode="email" autoComplete="username" placeholder="firstname.prn@vit.edu" value={email} onChange={(e) => setEmail(e.target.value)} onBlur={() => setTouched(true)} aria-invalid={!!eErr || undefined} aria-describedby={eErr ? "login-email-error" : undefined} required />
        </Field>
        <Field id="login-password" label="Password">
          <PasswordInput id="login-password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
        </Field>
        <button className="btn btn-primary btn-block" type="submit" disabled={busy || !email || !password}>
          {busy ? <><span className="spinner" aria-hidden="true" />Logging in</> : "Log in"}
        </button>
      </form>
      <p className="auth-switch">New here? <Link to="/register">Create an account</Link></p>
    </AuthLayout>
  );
}

const BRANCHES = ["Computer Engineering", "Information Technology", "AI & Data Science", "CSE (AI & ML)", "Electronics & Telecommunication", "Other"];
const YEARS = ["First Year", "Second Year", "Third Year", "Final Year"];

export function Register() {
  const [f, setF] = useState({ fullName: "", email: "", prn: "", branch: "", year: "", password: "", confirm: "" });
  const [touched, setTouched] = useState({});
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const touch = (k) => () => setTouched((t) => ({ ...t, [k]: true }));

  const errors = useMemo(() => ({
    fullName: f.fullName.trim().length < 2 ? "Enter your full name." : null,
    email: !f.email ? "Enter your college email." : emailError(f.email, true),
    prn: f.prn && !/^[A-Za-z0-9]{6,15}$/.test(f.prn.trim()) ? "PRN should be 6–15 letters or digits." : null,
    branch: !f.branch ? "Choose your branch." : null,
    year: !f.year ? "Choose your year." : null,
    password: f.password.length < 8 ? "Use at least 8 characters." : null,
    confirm: f.confirm !== f.password ? "Passwords don't match." : null,
  }), [f]);
  const show = (k) => (touched[k] || touched._submit) && errors[k];

  const submit = async (e) => {
    e.preventDefault();
    setTouched({ _submit: true }); setError(null);
    if (Object.values(errors).some(Boolean)) return;
    setBusy(true);
    try {
      await backend.signUp(f);
      navigate(`/verify?email=${encodeURIComponent(f.email.trim().toLowerCase())}`, { state: { justRegistered: true } });
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  };

  return (
    <AuthLayout title="Create your account" subtitle="Only @vit.edu email addresses can register.">
      <form className="form" onSubmit={submit} noValidate>
        {error && <div className="alert alert-error" role="alert"><span>{error}</span>{/exists/.test(error) && <Link to="/login">Log in</Link>}</div>}
        <Field id="reg-name" label="Full name" error={show("fullName")}>
          <input id="reg-name" className="input" autoComplete="name" value={f.fullName} onChange={set("fullName")} onBlur={touch("fullName")} aria-invalid={!!show("fullName") || undefined} />
        </Field>
        <Field id="reg-email" label="College email" hint="We'll email you a code to confirm it." error={show("email")}>
          <input id="reg-email" className="input" type="email" inputMode="email" autoComplete="email" placeholder="firstname.prn@vit.edu" value={f.email} onChange={set("email")} onBlur={touch("email")} aria-invalid={!!show("email") || undefined} />
        </Field>
        <div className="field-row">
          <Field id="reg-branch" label="Branch" error={show("branch")}>
            <select id="reg-branch" className="input" value={f.branch} onChange={set("branch")} onBlur={touch("branch")} aria-invalid={!!show("branch") || undefined}>
              <option value="">Select</option>
              {BRANCHES.map((b) => <option key={b}>{b}</option>)}
            </select>
          </Field>
          <Field id="reg-year" label="Year" error={show("year")}>
            <select id="reg-year" className="input" value={f.year} onChange={set("year")} onBlur={touch("year")} aria-invalid={!!show("year") || undefined}>
              <option value="">Select</option>
              {YEARS.map((y) => <option key={y}>{y}</option>)}
            </select>
          </Field>
        </div>
        <Field id="reg-prn" label="PRN (optional)" error={show("prn")}>
          <input id="reg-prn" className="input" autoComplete="off" value={f.prn} onChange={set("prn")} onBlur={touch("prn")} aria-invalid={!!show("prn") || undefined} />
        </Field>
        <div className="field-row">
          <Field id="reg-password" label="Password" hint="At least 8 characters." error={show("password")}>
            <PasswordInput id="reg-password" value={f.password} onChange={set("password")} autoComplete="new-password" invalid={!!show("password")} />
          </Field>
          <Field id="reg-confirm" label="Confirm password" error={show("confirm")}>
            <input id="reg-confirm" className="input" type="password" autoComplete="new-password" value={f.confirm} onChange={set("confirm")} onBlur={touch("confirm")} aria-invalid={!!show("confirm") || undefined} />
          </Field>
        </div>
        <button className="btn btn-primary btn-block" type="submit" disabled={busy}>
          {busy ? <><span className="spinner" aria-hidden="true" />Creating account</> : "Create account"}
        </button>
      </form>
      <p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p>
    </AuthLayout>
  );
}

export function Verify() {
  const [params] = useSearchParams();
  const email = (params.get("email") || "").toLowerCase();
  const [code, setCode] = useState("");
  const [error, setError] = useState(null);
  const [info, setInfo] = useState(null);
  const [busy, setBusy] = useState(false);
  const [cooldown, setCooldown] = useState(60);
  const navigate = useNavigate();
  const inputRef = useRef(null);

  useEffect(() => { inputRef.current && inputRef.current.focus(); }, []);
  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const submit = async (e) => {
    e && e.preventDefault();
    setError(null); setInfo(null);
    if (!/^\d{6,10}$/.test(code)) { setError("Enter the full code from the email."); return; }
    setBusy(true);
    try {
      await backend.verifyOtp(email, code);
      await backend.recordLogin();
      const u = await backend.getUser();
      if (u) {
        backend.logEvent(u.id, "email_verified", {}).catch(() => {});
        backend.logEvent(u.id, "login", { method: "otp" }).catch(() => {});
      }
      navigate("/", { replace: true });
    } catch (err) { setError(err.message); setCode(""); inputRef.current && inputRef.current.focus(); }
    finally { setBusy(false); }
  };

  const resend = async () => {
    setError(null); setInfo(null);
    try { await backend.resendOtp(email); setInfo(`We sent a new code to ${email}.`); setCooldown(60); }
    catch (err) { setError(err.message); }
  };

  if (!isVitEmail(email)) {
    return (
      <AuthLayout title="Confirm your email" subtitle="This link is missing your email address.">
        <p className="auth-switch"><Link to="/register">Register</Link> or <Link to="/login">log in</Link> to get a new code.</p>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Confirm your email" subtitle={<>Enter the code we sent to <b>{email}</b>. It expires in 1 hour.</>}>
      <form className="form" onSubmit={submit} noValidate>
        {error && <div className="alert alert-error" role="alert">{error}</div>}
        {info && <div className="alert alert-ok" role="status">{info}</div>}
        <Field id="otp" label="Verification code">
          <input ref={inputRef} id="otp" className="input input-otp num" inputMode="numeric" autoComplete="one-time-code" maxLength={10} value={code}
            onChange={(e) => { const v = e.target.value.replace(/\D/g, "").slice(0, 10); setCode(v); }} placeholder="Enter code" aria-describedby="otp-hint" />
        </Field>
        <p className="field-hint" id="otp-hint"><Icon name="mail" size={14} /> Check your college inbox and spam folder for an email from End-Sem Academy.</p>
        <button className="btn btn-primary btn-block" type="submit" disabled={busy || code.length < 6}>
          {busy ? <><span className="spinner" aria-hidden="true" />Verifying</> : "Verify and continue"}
        </button>
      </form>
      <p className="auth-switch">
        Didn't get it?{" "}
        {cooldown > 0 ? <span className="muted">Send a new code in <span className="num">{cooldown}</span>s</span> : <button type="button" className="link-btn" onClick={resend}>Send a new code</button>}
      </p>
    </AuthLayout>
  );
}

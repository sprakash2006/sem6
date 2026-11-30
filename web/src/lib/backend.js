// One API for the whole app. It talks to Supabase, or, in demo mode, to this browser's storage.
import { supabase, DEMO_MODE, isValidEmail } from "./supabase";

const SESSION_ID = (() => {
  try {
    const k = "esa.session-id";
    let id = sessionStorage.getItem(k);
    if (!id) { id = crypto.randomUUID(); sessionStorage.setItem(k, id); }
    return id;
  } catch { return "no-session-storage"; }
})();

const invalidEmail = () => new Error("Enter a valid email address.");

function friendly(error) {
  const msg = (error && error.message) || String(error || "");
  if (/invalid login credentials/i.test(msg)) return new Error("That email and password don't match. Check them and try again.");
  if (/database error saving new user/i.test(msg)) return new Error("We couldn't create your account. Try again.");
  if (/rate limit|too many/i.test(msg)) return new Error("Too many attempts. Wait a minute, then try again.");
  if (/token has expired|otp.*expired|invalid.*otp|token.*invalid/i.test(msg)) return new Error("That code is wrong or has expired. Check the latest email or send a new code.");
  if (/password should be at least/i.test(msg)) return new Error("Use a password with at least 8 characters.");
  if (/failed to fetch|network/i.test(msg)) return new Error("Can't reach the server. Check your internet connection and try again.");
  return new Error(msg || "Something went wrong. Try again.");
}

/* ===================================================================== */
/* Supabase implementation                                               */
/* ===================================================================== */
const sb = {
  async getUser() {
    const { data } = await supabase.auth.getSession();
    return data.session ? data.session.user : null;
  },
  onAuthChange(cb) {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => cb(session ? session.user : null));
    return () => data.subscription.unsubscribe();
  },
  async getProfile(user) {
    const { data, error } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
    if (error) throw friendly(error);
    return data;
  },
  async signUp({ email, password, fullName, prn, branch, year }) {
    if (!isValidEmail(email)) throw invalidEmail();
    const { data, error } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: { data: { full_name: fullName.trim(), prn: prn.trim(), branch, year } },
    });
    if (error) throw friendly(error);
    if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
      throw new Error("An account with this email already exists. Log in instead.");
    }
    return { needsVerification: !data.session };
  },
  async verifyOtp(email, token) {
    let { error } = await supabase.auth.verifyOtp({ email, token, type: "email" });
    if (error) ({ error } = await supabase.auth.verifyOtp({ email, token, type: "signup" }));
    if (error) throw friendly(error);
  },
  async resendOtp(email) {
    const { error } = await supabase.auth.resend({ type: "signup", email });
    if (error) throw friendly(error);
  },
  async signIn(email, password) {
    if (!isValidEmail(email)) throw invalidEmail();
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim().toLowerCase(), password });
    if (error) {
      if (error.code === "email_not_confirmed" || /email not confirmed/i.test(error.message)) {
        const e = new Error("Confirm your email before logging in."); e.code = "email_not_confirmed"; throw e;
      }
      throw friendly(error);
    }
  },
  async signOut() { await supabase.auth.signOut(); },
  async recordLogin() { await supabase.rpc("record_login"); },

  async loadProgress() {
    const [p, s] = await Promise.all([
      supabase.from("lecture_progress").select("lecture_key, completed, watch_seconds"),
      supabase.from("course_state").select("course_id, last_module, last_lecture"),
    ]);
    if (p.error) throw friendly(p.error);
    if (s.error) throw friendly(s.error);
    const done = {}, watch = {}, last = {};
    p.data.forEach((r) => { if (r.completed) done[r.lecture_key] = true; watch[r.lecture_key] = r.watch_seconds || 0; });
    s.data.forEach((r) => { last[r.course_id] = { m: r.last_module, v: r.last_lecture }; });
    return { done, watch, last };
  },
  async setComplete(userId, lec, completed) {
    const { error } = await supabase.from("lecture_progress").upsert({
      user_id: userId, lecture_key: lec.key, course_id: lec.courseId, module_id: lec.moduleId, video_id: lec.videoId,
      completed, completed_at: completed ? new Date().toISOString() : null, updated_at: new Date().toISOString(),
    }, { onConflict: "user_id,lecture_key" });
    if (error) throw friendly(error);
  },
  async setLast(userId, courseId, m, v) {
    await supabase.from("course_state").upsert({ user_id: userId, course_id: courseId, last_module: m, last_lecture: v, updated_at: new Date().toISOString() }, { onConflict: "user_id,course_id" });
  },
  async addWatchTime(lec, seconds) {
    await supabase.rpc("add_watch_time", { p_lecture_key: lec.key, p_course_id: lec.courseId, p_module_id: lec.moduleId, p_video_id: lec.videoId, p_seconds: seconds });
  },
  async getNote(lectureKey) {
    const { data } = await supabase.from("lecture_notes").select("body, updated_at").eq("lecture_key", lectureKey).maybeSingle();
    return data;
  },
  async saveNote(userId, lec, body) {
    const { error } = await supabase.from("lecture_notes").upsert({
      user_id: userId, lecture_key: lec.key, course_id: lec.courseId, module_id: lec.moduleId, video_id: lec.videoId, body, updated_at: new Date().toISOString(),
    }, { onConflict: "user_id,lecture_key" });
    if (error) throw friendly(error);
  },
  async logEvent(userId, event, payload = {}) {
    const { courseId = null, moduleId = null, videoId = null, ...metadata } = payload;
    await supabase.from("activity_logs").insert({
      user_id: userId, event, course_id: courseId, module_id: moduleId, video_id: videoId,
      path: location.pathname + location.search, metadata, session_id: SESSION_ID, user_agent: navigator.userAgent,
    });
  },
  async myActivity(limit = 50) {
    const { data, error } = await supabase.from("activity_logs").select("id, event, course_id, module_id, video_id, path, metadata, created_at").order("created_at", { ascending: false }).limit(limit);
    if (error) throw friendly(error);
    return data;
  },
  async adminOverview() {
    const [u, a] = await Promise.all([
      supabase.from("admin_user_overview").select("*").order("last_login_at", { ascending: false, nullsFirst: false }),
      supabase.from("activity_logs").select("id, event, course_id, module_id, video_id, path, created_at, profiles(email, full_name)").order("created_at", { ascending: false }).limit(100),
    ]);
    if (u.error) throw friendly(u.error);
    if (a.error) throw friendly(a.error);
    return { users: u.data, activity: a.data };
  },
};

/* ===================================================================== */
/* Demo implementation (development preview only)                        */
/* ===================================================================== */
const ls = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ } },
};
const listeners = new Set();
const demoUser = () => { const e = ls.get("demo.session", null); return e ? { id: "demo-" + e, email: e } : null; };
const emit = () => listeners.forEach((cb) => cb(demoUser()));
const uKey = (k) => `demo.${(demoUser() || {}).email}.${k}`;
const DEMO_CODE = "123456";

const demo = {
  async getUser() { return demoUser(); },
  onAuthChange(cb) { listeners.add(cb); return () => listeners.delete(cb); },
  async getProfile(user) {
    const u = ls.get("demo.users", {})[user.email];
    return u ? u.profile : null;
  },
  async signUp({ email, password, fullName, prn, branch, year }) {
    if (!isValidEmail(email)) throw invalidEmail();
    const users = ls.get("demo.users", {});
    const e = email.trim().toLowerCase();
    if (users[e] && users[e].verified) throw new Error("An account with this email already exists. Log in instead.");
    users[e] = { password, verified: false, profile: { id: "demo-" + e, email: e, full_name: fullName.trim(), prn: prn.trim(), branch, year, role: "admin", login_count: 0, created_at: new Date().toISOString(), last_login_at: null, email_verified_at: null } };
    ls.set("demo.users", users);
    return { needsVerification: true };
  },
  async verifyOtp(email, token) {
    const users = ls.get("demo.users", {});
    if (!users[email]) throw new Error("No sign-up is waiting for this email. Register first.");
    if (token !== DEMO_CODE) throw new Error("That code is wrong or has expired. Check the latest email or send a new code.");
    users[email].verified = true; users[email].profile.email_verified_at = new Date().toISOString();
    ls.set("demo.users", users); ls.set("demo.session", email); emit();
  },
  async resendOtp() {},
  async signIn(email, password) {
    if (!isValidEmail(email)) throw invalidEmail();
    const e = email.trim().toLowerCase();
    const u = ls.get("demo.users", {})[e];
    if (!u || u.password !== password) throw new Error("That email and password don't match. Check them and try again.");
    if (!u.verified) { const err = new Error("Confirm your email before logging in."); err.code = "email_not_confirmed"; throw err; }
    ls.set("demo.session", e); emit();
  },
  async signOut() { try { localStorage.removeItem("demo.session"); } catch { /* ignore */ } emit(); },
  async recordLogin() {
    const users = ls.get("demo.users", {}); const u = users[(demoUser() || {}).email];
    if (u) { u.profile.login_count += 1; u.profile.last_login_at = new Date().toISOString(); ls.set("demo.users", users); }
  },
  async loadProgress() { return { done: ls.get(uKey("done"), {}), watch: ls.get(uKey("watch"), {}), last: ls.get(uKey("last"), {}) }; },
  async setComplete(_u, lec, completed) { const d = ls.get(uKey("done"), {}); if (completed) d[lec.key] = true; else delete d[lec.key]; ls.set(uKey("done"), d); },
  async setLast(_u, courseId, m, v) { const l = ls.get(uKey("last"), {}); l[courseId] = { m, v }; ls.set(uKey("last"), l); },
  async addWatchTime(lec, s) { const w = ls.get(uKey("watch"), {}); w[lec.key] = (w[lec.key] || 0) + s; ls.set(uKey("watch"), w); },
  async getNote(key) { return ls.get(uKey("notes"), {})[key] || null; },
  async saveNote(_u, lec, body) { const n = ls.get(uKey("notes"), {}); n[lec.key] = { body, updated_at: new Date().toISOString() }; ls.set(uKey("notes"), n); },
  async logEvent(_u, event, payload = {}) {
    const { courseId = null, moduleId = null, videoId = null, ...metadata } = payload;
    const log = ls.get(uKey("log"), []);
    log.unshift({ id: Date.now() + Math.random(), event, course_id: courseId, module_id: moduleId, video_id: videoId, path: location.pathname, metadata, created_at: new Date().toISOString() });
    ls.set(uKey("log"), log.slice(0, 300));
  },
  async myActivity(limit = 50) { return ls.get(uKey("log"), []).slice(0, limit); },
  async adminOverview() {
    const users = Object.values(ls.get("demo.users", {})).map((u) => ({ ...u.profile, completed_lectures: Object.keys(ls.get(`demo.${u.profile.email}.done`, {})).length, watch_seconds: Object.values(ls.get(`demo.${u.profile.email}.watch`, {})).reduce((a, b) => a + b, 0), events: ls.get(`demo.${u.profile.email}.log`, []).length }));
    const activity = users.flatMap((u) => ls.get(`demo.${u.email}.log`, []).map((r) => ({ ...r, profiles: { email: u.email, full_name: u.full_name } }))).sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 100);
    return { users, activity };
  },
};

export const backend = DEMO_MODE ? demo : sb;

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { backend } from "./backend";

const SessionContext = createContext(null);

/** Holds the signed-in user, their profile and their course progress. */
export function SessionProvider({ children }) {
  const [user, setUser] = useState(undefined); // undefined = still checking
  const [profile, setProfile] = useState(null);
  const [progress, setProgress] = useState({ done: {}, watch: {}, last: {} });
  const [progressReady, setProgressReady] = useState(false);
  const userRef = useRef(null);

  const loadFor = useCallback(async (u) => {
    userRef.current = u;
    setUser(u);
    if (!u) { setProfile(null); setProgress({ done: {}, watch: {}, last: {} }); setProgressReady(false); return; }
    try {
      const [p, prog] = await Promise.all([backend.getProfile(u), backend.loadProgress()]);
      if (userRef.current !== u) return;
      setProfile(p); setProgress(prog); setProgressReady(true);
    } catch (e) {
      console.error(e); setProgressReady(true);
    }
  }, []);

  useEffect(() => {
    let alive = true;
    backend.getUser().then((u) => { if (alive) loadFor(u); });
    const off = backend.onAuthChange((u) => {
      if ((u && u.id) !== (userRef.current && userRef.current.id)) loadFor(u);
    });
    return () => { alive = false; off(); };
  }, [loadFor]);

  const lastLog = useRef({ sig: "", at: 0 });
  const log = useCallback((event, payload) => {
    const u = userRef.current;
    if (!u) return;
    // Drop an identical event fired again within a second (double renders, double clicks).
    const sig = event + JSON.stringify(payload || {});
    const now = Date.now();
    if (sig === lastLog.current.sig && now - lastLog.current.at < 1000) return;
    lastLog.current = { sig, at: now };
    backend.logEvent(u.id, event, payload).catch(() => {});
  }, []);

  const setComplete = useCallback((lec, completed, source = "manual") => {
    const u = userRef.current; if (!u) return;
    setProgress((p) => {
      const done = { ...p.done };
      if (completed) done[lec.key] = true; else delete done[lec.key];
      return { ...p, done };
    });
    backend.setComplete(u.id, lec, completed).catch((e) => console.error(e));
    log(completed ? "lecture_completed" : "lecture_uncompleted", { courseId: lec.courseId, moduleId: lec.moduleId, videoId: lec.videoId, source });
  }, [log]);

  const setLast = useCallback((courseId, m, v) => {
    const u = userRef.current; if (!u) return;
    setProgress((p) => ({ ...p, last: { ...p.last, [courseId]: { m, v } } }));
    backend.setLast(u.id, courseId, m, v).catch(() => {});
  }, []);

  const addWatch = useCallback((lec, seconds) => {
    if (!userRef.current || seconds <= 0) return;
    setProgress((p) => ({ ...p, watch: { ...p.watch, [lec.key]: (p.watch[lec.key] || 0) + seconds } }));
    backend.addWatchTime(lec, seconds).catch(() => {});
  }, []);

  const refreshProfile = useCallback(async () => {
    if (userRef.current) setProfile(await backend.getProfile(userRef.current));
  }, []);

  const value = useMemo(() => ({
    user, profile, progress, progressReady, log, setComplete, setLast, addWatch, refreshProfile,
  }), [user, profile, progress, progressReady, log, setComplete, setLast, addWatch, refreshProfile]);

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export const useSession = () => useContext(SessionContext);

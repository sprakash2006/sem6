import { useEffect } from "react";
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { SessionProvider, useSession } from "./lib/session";
import { DEMO_MODE, isConfigured } from "./lib/supabase";
import Header from "./components/Header";
import { Login, Register, Verify } from "./pages/Auth";
import Home from "./pages/Home";
import Landing from "./pages/Landing";
import Course from "./pages/Course";
import Learn from "./pages/Learn";
import Search from "./pages/Search";
import Account from "./pages/Account";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";

function Splash() {
  return <div className="loading-screen"><span className="spinner" aria-hidden="true" />Loading End-Sem Academy…</div>;
}

function PageViews() {
  const { pathname } = useLocation();
  const { user, log } = useSession();
  useEffect(() => { if (user) log("page_view", { page: pathname }); window.scrollTo(0, 0); }, [pathname, user, log]);
  return null;
}

/** Signed-in, verified users only. */
function RequireAuth() {
  const { user } = useSession();
  const location = useLocation();
  if (user === undefined) return <Splash />;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  return <Outlet />;
}

/** Signed-out users only. */
function GuestOnly() {
  const { user } = useSession();
  if (user === undefined) return <Splash />;
  if (user) return <Navigate to="/my-learning" replace />;
  return <Outlet />;
}

function Shell() {
  return (
    <>
      {DEMO_MODE && <div className="demo-bar">Preview mode · data stays in this browser · connect Supabase for real accounts</div>}
      <Header />
      <Outlet />
      <footer className="footer"><div className="wrap">End-Sem Academy · Lectures are streamed from YouTube and belong to their creators. <strong>Creators can ask for removal at <a href="mailto:prakashswami.dev@gmail.com">prakashswami.dev@gmail.com</a>.</strong></div></footer>
    </>
  );
}

function SetupNeeded() {
  return (
    <div className="page wrap page-pad">
      <div className="empty setup">
        <h1 className="page-title">Connect Supabase to finish setup</h1>
        <p className="muted">Accounts, email codes and progress are stored in Supabase. Add your project's details, then restart the dev server.</p>
        <ol className="setup-steps">
          <li>Copy <code>.env.example</code> to <code>.env.local</code>.</li>
          <li>Paste your project URL and anon key from Supabase → Project Settings → API.</li>
          <li>Run the SQL in <code>supabase/migrations</code> in the Supabase SQL editor.</li>
          <li>Follow the email-code steps in <code>README.md</code>.</li>
        </ol>
      </div>
    </div>
  );
}

export default function App() {
  if (!isConfigured && !DEMO_MODE) return <SetupNeeded />;
  return (
    <BrowserRouter>
      <SessionProvider>
        <PageViews />
        <Routes>
          <Route element={<GuestOnly />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>
          <Route path="/verify" element={<Verify />} />
          <Route element={<Shell />}>
            <Route path="/" element={<Landing />} />
          </Route>
          <Route element={<RequireAuth />}>
            <Route path="/learn/:courseId/:mi?/:vi?" element={<Learn />} />
            <Route element={<Shell />}>
              <Route path="/my-learning" element={<Home />} />
              <Route path="/course/:courseId" element={<Course />} />
              <Route path="/search" element={<Search />} />
              <Route path="/account" element={<Account />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Route>
        </Routes>
      </SessionProvider>
    </BrowserRouter>
  );
}

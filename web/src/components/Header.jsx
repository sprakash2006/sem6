import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate, useSearchParams } from "react-router-dom";
import Icon from "./Icon";
import { useSession } from "../lib/session";
import { backend } from "../lib/backend";

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="End-Sem Academy home">
      <img className="logo-mark" src="/logo-mark.svg" alt="" width="34" height="34" />
      <span className="logo-text"><b>End-Sem</b><span>Academy</span></span>
    </Link>
  );
}

export const initials = (name, email) => {
  const src = (name || email || "?").trim();
  const parts = src.split(/\s+/).filter(Boolean);
  return ((parts[0] || "?")[0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
};

function UserMenu() {
  const { user, profile, log } = useSession();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const name = (profile && profile.full_name) || user.email;
  const signOut = async () => {
    log("logout");
    await backend.signOut();
    navigate("/login", { replace: true });
  };

  return (
    <div className="usermenu" ref={ref}>
      <button type="button" className="avatar-btn" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className="avatar">{initials(profile && profile.full_name, user.email)}</span>
      </button>
      {open && (
        <div className="menu" role="menu">
          <div className="menu-head">
            <span className="avatar avatar-lg">{initials(profile && profile.full_name, user.email)}</span>
            <div className="menu-id"><b>{name}</b><span>{user.email}</span></div>
          </div>
          <Link role="menuitem" to="/my-learning" onClick={() => setOpen(false)}><Icon name="list" />My learning</Link>
          <Link role="menuitem" to="/account" onClick={() => setOpen(false)}><Icon name="user" />Account</Link>
          {profile && profile.role === "admin" && (
            <Link role="menuitem" to="/admin" onClick={() => setOpen(false)}><Icon name="shield" />Admin</Link>
          )}
          <button role="menuitem" type="button" onClick={signOut}><Icon name="logout" />Log out</button>
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get("q") || "");
  const navigate = useNavigate();
  const { user, log } = useSession();

  useEffect(() => { setQ(params.get("q") || ""); }, [params]);

  if (!user) {
    return (
      <header className="topbar">
        <div className="topbar-inner">
          <Logo />
          {user === null && (
            <div className="guest-actions">
              <Link className="btn btn-secondary btn-sm" to="/login">Log in</Link>
              <Link className="btn btn-primary btn-sm" to="/register">Sign up</Link>
            </div>
          )}
        </div>
      </header>
    );
  }

  const submit = (e) => {
    e.preventDefault();
    const term = q.trim();
    if (!term) return;
    log("search", { query: term });
    navigate(`/search?q=${encodeURIComponent(term)}`);
  };

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Logo />
        <form className="search" role="search" onSubmit={submit}>
          <Icon name="search" />
          <input id="site-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search lectures, e.g. RSA, k-means, histogram" aria-label="Search lectures" />
        </form>
        <nav className="topnav" aria-label="Main">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/my-learning">My learning</NavLink>
        </nav>
        <UserMenu />
      </div>
    </header>
  );
}

import { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  Activity, BookOpen, Brain, ChevronDown, Code2, Flame, LayoutDashboard,
  LogOut, Menu, Search, Settings, Sparkles, Trophy, X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useAppData } from "../context/AppDataContext";

const navigation = [
  { to: "/app", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/app/roadmaps", label: "Learning roadmaps", icon: BookOpen },
  { to: "/app/practice", label: "Coding practice", icon: Code2 },
  { to: "/app/quizzes", label: "Quizzes", icon: Brain },
  { to: "/app/analytics", label: "Progress analytics", icon: Activity },
];

const titleByPath: Record<string, string> = {
  "/app": "Your learning overview",
  "/app/roadmaps": "Explore roadmaps",
  "/app/practice": "Coding practice",
  "/app/quizzes": "Knowledge check",
  "/app/analytics": "Progress analytics",
  "/app/settings": "Your profile",
};

export function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { data, streaks, ready, syncError } = useAppData();
  const location = useLocation();
  const navigate = useNavigate();
  const currentTitle = location.pathname.startsWith("/app/roadmaps/") ? "Topic lesson"
    : location.pathname.startsWith("/app/quizzes/") ? "Quiz session"
      : titleByPath[location.pathname] ?? "PrepPath";

  const handleLogout = async () => {
    if (!window.confirm("Are you sure you want to sign out?")) return;
    await logout();
    setProfileMenuOpen(false);
    navigate("/");
  };

  const profileActions = [
    { label: "My Profile", onClick: () => { setProfileMenuOpen(false); navigate("/app/settings"); } },
    { label: "My Learning", onClick: () => { setProfileMenuOpen(false); navigate("/app/roadmaps"); } },
    { label: "Settings", onClick: () => { setProfileMenuOpen(false); navigate("/app/settings"); } },
    { label: "Sign Out", onClick: () => { void handleLogout(); } },
  ];

  const navContent = (
    <>
      <NavLink to="/app" className="brand brand-sidebar" onClick={() => setMobileOpen(false)}>
        <span className="brand-mark"><Sparkles size={19} fill="currentColor" /></span>
        <span>prep<span className="brand-accent">path</span></span>
      </NavLink>
      <div className="workspace-label">WORKSPACE</div>
      <nav className="side-nav">
        {navigation.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} onClick={() => setMobileOpen(false)} className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
            <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="streak-mini"><span className="streak-icon"><Flame size={16} fill="currentColor" /></span><div><strong>{streaks.current} day streak</strong><small>Keep your momentum</small></div></div>
        <NavLink to="/app/settings" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} onClick={() => setMobileOpen(false)}><Settings size={18} /><span>Settings</span></NavLink>
        <button className="nav-link logout-link" onClick={() => { void handleLogout(); }}><LogOut size={18} /><span>Log out</span></button>
        <div className="profile-menu-wrapper">
          <button type="button" className="sidebar-user" onClick={() => setProfileMenuOpen((open) => !open)} aria-label="Open profile menu">
            <div className="avatar">{(data.profile.name || user?.displayName || "A").slice(0, 1).toUpperCase()}</div>
            <div className="sidebar-user-copy"><strong>{data.profile.name || user?.displayName}</strong><small>{user?.isDemo ? "Demo workspace" : "Student account"}</small></div>
            <ChevronDown size={15} className="muted" />
          </button>
          {profileMenuOpen && <div className="profile-menu" role="menu" aria-label="Profile menu">
            {profileActions.map((action) => <button key={action.label} type="button" className="profile-menu-item" onClick={action.onClick}>{action.label}</button>)}
          </div>}
        </div>
      </div>
    </>
  );

  if (!ready) {
    return (
      <div className="screen-loading">
        {syncError ? <div className="inline-error">Could not load your saved workspace: {syncError} <button className="text-button" onClick={() => window.location.reload()}>Retry</button></div> : <><span className="spinner" />Loading your saved progress…</>}
      </div>
    );
  }

  return (
    <div className={data.profile.darkMode ? "app-layout dark-theme" : "app-layout"}>
      {mobileOpen && <button className="mobile-backdrop" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar${mobileOpen ? " sidebar-open" : ""}`}>
        <button className="mobile-close" aria-label="Close menu" onClick={() => setMobileOpen(false)}><X size={20} /></button>
        {navContent}
      </aside>
      <section className="app-content">
        <header className="topbar">
          <button className="icon-button mobile-menu" aria-label="Open menu" onClick={() => setMobileOpen(true)}><Menu size={21} /></button>
          <div><p className="eyebrow">YOUR PREPARATION, YOUR PACE</p><h1>{currentTitle}</h1></div>
          <div className="topbar-actions">
            <button className="search-chip" onClick={() => navigate("/app/roadmaps")}><Search size={16} /><span>Find a topic</span><kbd>/</kbd></button>
            <button className="points-chip" onClick={() => navigate("/app/analytics")}><Trophy size={15} /><strong>{data.points}</strong><span>pts</span></button>
            <div className="profile-menu-wrapper topbar-profile">
              <button type="button" className="avatar avatar-top" onClick={() => setProfileMenuOpen((open) => !open)} aria-label="Open profile menu">{(data.profile.name || "A").slice(0, 1).toUpperCase()}</button>
              {profileMenuOpen && <div className="profile-menu" role="menu" aria-label="Profile menu">
                {profileActions.map((action) => <button key={action.label} type="button" className="profile-menu-item" onClick={action.onClick}>{action.label}</button>)}
              </div>}
            </div>
          </div>
        </header>
        <main className="page-content"><Outlet /></main>
        <footer className="app-footer"><span>© 2026 PrepPath</span><span>Learn smart. Practice daily.</span></footer>
      </section>
    </div>
  );
}

import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

const LINKS = [
  { to: "/dashboard", icon: "▦", label: "Dashboard" },
  { to: "/products", icon: "□", label: "Products" },
  { to: "/sales", icon: "₱", label: "Sales" },
];

export default function Layout({ title, children }) {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  // The stylesheet opens the mobile sidebar through a class on <body>.
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);
  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    document.title = `${title} · VBizStock`;
  }, [title]);

  return (
    <>
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">VB</span>
          <div>
            <strong>VBizStock</strong>
            <small>Sales &amp; Inventory Management</small>
          </div>
        </div>
        <nav aria-label="Main navigation">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
              <span>{l.icon}</span> {l.label}
            </NavLink>
          ))}
        </nav>
        <button className="sidebar-close" type="button" aria-label="Close navigation menu" onClick={() => setOpen(false)}>
          &times;
        </button>
      </aside>
      <button className="sidebar-backdrop" type="button" aria-label="Close navigation menu" onClick={() => setOpen(false)} />
      <main className="main">
        <header className="topbar">
          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <div>
            <p className="eyebrow">SMALL BUSINESS MANAGEMENT</p>
            <h1>{title}</h1>
          </div>
        </header>
        {children}
      </main>
    </>
  );
}

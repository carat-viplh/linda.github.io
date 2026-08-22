import { useState } from "react";
import { NavLink } from "react-router-dom";
import { site } from "../data/site.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  function close() {
    setOpen(false);
  }

  return (
    <>
      <header className="navbar">
        <NavLink to="/" className="brand" onClick={close}>
          {site.brand}
        </NavLink>

        <nav className="nav-links" aria-label="Primary">
          {site.nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) => (isActive ? "nav-link is-active" : "nav-link")}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <span className="nav-status">SYSTEM_STATUS</span>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <div className={`nav-drawer ${open ? "is-open" : ""}`}>
        {site.nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) => (isActive ? "nav-link is-active" : "nav-link")}
            onClick={close}
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </>
  );
}

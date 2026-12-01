import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import ThemeToggle from "../Toggle/Toggle";
import "./Nav.css";

const SECTIONS = [
  { id: "hero", label: "Home", color: "#17357a" },
  { id: "case-studies", label: "Case Studies", color: "#4e6851" },
  { id: "builds", label: "Builds", color: "#4f1f50" },
  { id: "about", label: "About", color: "#a1281a", route: "/about" },
  { id: "changelog", label: "Changelog", color: "#951297" },
];

// Inline submenus per section. Case Studies = professional (resume) work;
// Builds = personal, free-time projects. (JS7-401)
const SUBMENUS = {
  "case-studies": {
    kicker: "Professional work",
    links: [
      { path: "/case-studies/inbox-insight", label: "Inbox to Insight" },
      { path: "/case-studies/global-marketing", label: "Global Marketing Gap" },
      { path: "/case-studies/source-of-truth", label: "Source of Truth" },
    ],
  },
  builds: {
    kicker: "Free-time builds",
    links: [
      { path: "/builds/pantone14k", label: "Pantone 14K" },
      { path: "/builds/the-pintern", label: "The Pintern" },
      { path: "/builds/virtual-simon", label: "Virtual Simon" },
    ],
  },
};

const ROUTE_TO_SECTION = {
  "/about": "about",
  "/builds": "builds",
  "/changelog": "changelog",
  "/builds/pantone14k": "builds",
  "/builds/the-pintern": "builds",
  "/builds/virtual-simon": "builds",
  "/case-studies/inbox-insight": "case-studies",
  "/case-studies/global-marketing": "case-studies",
  "/case-studies/source-of-truth": "case-studies",
};

export default function Nav() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const observerRef = useRef(null);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // On non-home routes, derive active section from pathname
  useEffect(() => {
    if (!isHome) {
      const section = ROUTE_TO_SECTION[location.pathname] || "";
      setActiveSection(section);
    }
  }, [isHome, location.pathname]);

  // IntersectionObserver for homepage scroll tracking
  useEffect(() => {
    if (!isHome) return;

    const sectionEls = SECTIONS
      .filter((s) => !s.route)
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);
    if (sectionEls.length === 0) return;

    const visibleSections = new Map();

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleSections.delete(entry.target.id);
          }
        });

        let best = null;
        let bestTop = Infinity;
        visibleSections.forEach((_, id) => {
          const el = document.getElementById(id);
          if (el) {
            const top = Math.abs(el.getBoundingClientRect().top);
            if (top < bestTop) {
              bestTop = top;
              best = id;
            }
          }
        });

        if (best) {
          setActiveSection(best);
          if (window.location.hash !== `#${best}`) {
            window.history.replaceState(null, "", `#${best}`);
          }
        }
      },
      { threshold: [0, 0.1, 0.25, 0.5], rootMargin: "-10% 0px -10% 0px" }
    );

    sectionEls.forEach((el) => observerRef.current.observe(el));
    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, [isHome]);

  const handleSectionClick = useCallback(
    (e, sectionId, route) => {
      e.preventDefault();
      if (route) {
        navigate(route);
        return;
      }
      if (isHome) {
        const el = document.getElementById(sectionId);
        if (el) {
          setActiveSection(sectionId);
          el.scrollIntoView({ behavior: "instant" });
        }
      } else {
        navigate("/");
        requestAnimationFrame(() => {
          setTimeout(() => {
            const el = document.getElementById(sectionId);
            if (el) el.scrollIntoView({ behavior: "instant" });
          }, 50);
        });
      }
    },
    [isHome, navigate]
  );

  const markerColor = SECTIONS.find((s) => s.id === activeSection)?.color || "#c3c3c3";

  return (
    <>
      {/* ── Mobile top bar ── */}
      <div className="nav-mobile-bar">
        <div className="nav-mobile-identity">
          <span className="nav-workspace-name">Jessica [@]</span>
          <span className="nav-workspace-url">jessysiete.com</span>
        </div>
        <button
          className="nav-hamburger"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation"
        >
          <span className="nav-hamburger-line" />
          <span className="nav-hamburger-line" />
          <span className="nav-hamburger-line" />
        </button>
        {/* Section marker — horizontal line under header */}
        <div
          className="nav-header-marker"
          style={{ backgroundColor: markerColor }}
        />
      </div>

      {/* ── Mobile overlay ── */}
      {mobileOpen && (
        <div className="nav-mobile-overlay" onClick={() => setMobileOpen(false)} />
      )}

      {/* ── Sidebar / Drawer ── */}
      <nav className={`nav-sidebar${mobileOpen ? " is-open" : ""}`} aria-label="Primary">
        {/* Desktop workspace header */}
        <div className="nav-workspace-header">
          <span className="nav-workspace-name">Jessica [@]</span>
          <span className="nav-workspace-url">jessysiete.com</span>
        </div>

        {/* Mobile X close button */}
        <button
          className="nav-close"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation"
        >
          &#10005;
        </button>

        {/* Section links */}
        <ul className="nav-section-list">
          {SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            const submenu = SUBMENUS[section.id];
            return (
              <li key={section.id} className="nav-section-item">
                <a
                  href={section.route || `#${section.id}`}
                  className={`nav-section-link${isActive ? " is-active" : ""}`}
                  onClick={(e) => handleSectionClick(e, section.id, section.route)}
                  aria-current={isActive ? "true" : undefined}
                  style={isActive ? { "--accent": section.color } : undefined}
                  title={section.label}
                >
                  <span
                    className={`nav-section-dot${isActive ? " is-active" : ""}`}
                    style={{ "--dot-color": section.color }}
                  />
                  <span className="nav-section-label">{section.label}</span>
                </a>

                {submenu && (
                  <ul className="nav-inline-submenu">
                    {submenu.kicker && (
                      <li className="nav-submenu-kicker" aria-hidden="true">
                        {submenu.kicker}
                      </li>
                    )}
                    {submenu.links.map((item) => (
                      <li key={item.path}>
                        <Link
                          to={item.path}
                          className={`nav-submenu-link${location.pathname === item.path ? " is-active" : ""}`}
                          style={{ "--accent": section.color }}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>

        {/* Bottom utility row */}
        <div className="nav-utility">
          <a
            href="/assets/Documents/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-utility-link"
          >
            Resume
          </a>
          <a
            href="mailto:jessica@jessysiete.com?subject=Greetings"
            className="nav-utility-link"
          >
            Contact
          </a>
          <ThemeToggle />
        </div>

        {/* Desktop vertical section marker */}
        <div
          className="nav-section-marker"
          style={{ backgroundColor: markerColor }}
        />
      </nav>

      {/* ── Mobile bottom dot rail ── */}
      <div className="nav-dot-rail">
        {SECTIONS.map((section) => {
          const isActive = activeSection === section.id;
          return (
            <a
              key={section.id}
              href={section.route || `#${section.id}`}
              className={`nav-dot-rail-item${isActive ? " is-active" : ""}`}
              onClick={(e) => handleSectionClick(e, section.id, section.route)}
              title={section.label}
            >
              <span
                className="nav-dot-rail-dot"
                style={{ "--dot-color": section.color }}
              />
            </a>
          );
        })}
      </div>
    </>
  );
}

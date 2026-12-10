import { useCallback, useEffect, useState } from "react";

function LogoIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <polyline points="2 12 6 12 9 4 15 20 18 12 22 12" />
    </svg>
  );
}

function LogoWordmark({ className }) {
  return <span className={className}>Sensora</span>;
}

/**
 * Adaptive topbar with centered primary navigation, right-aligned settings link,
 * and a full-screen mobile menu drawer.
 */
export default function Topbar({ page, setPage, t }) {
  const [settled, setSettled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const centerLinks = [
    { label: t("overview"), name: "overview" },
    { label: t("sensors"), name: "sensors" },
  ];

  const allLinks = [
    ...centerLinks,
    { label: t("settings"), name: "settings" },
  ];

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setSettled(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e) => {
      if (e.matches) setMenuOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const toggleMenu = useCallback(() => setMenuOpen((prev) => !prev), []);

  const handleNavigate = useCallback(
    (e, targetPage) => {
      e.preventDefault();
      setPage(targetPage);
      setMenuOpen(false);
    },
    [setPage]
  );

  return (
    <>
      <header
        className={`eq-header ${menuOpen ? "is-menu-open" : ""} ${
          scrolled ? "is-scrolled" : ""
        }`}
      >
        {/* Desktop Topbar */}
        <div className="eq-container eq-desktop-bar">
          <a
            href="#overview"
            aria-label="Sensora"
            className={`eq-logo ${settled ? "is-settled" : ""}`}
            onClick={(e) => handleNavigate(e, "overview")}
          >
            <LogoIcon className="eq-logo-icon" />
            <span className="eq-logo-wordmark-wrap">
              <LogoWordmark className="eq-logo-wordmark" />
            </span>
          </a>

          <nav className="eq-center-nav" aria-label="Primary">
            {centerLinks.map((item, idx) => {
              const active = page === item.name;
              return (
                <div
                  key={item.name}
                  className={`eq-nav-item ${settled ? "is-visible" : ""}`}
                  style={{ transitionDelay: `${idx * 80}ms` }}
                >
                  <a
                    href={`#${item.name}`}
                    aria-current={active ? "page" : undefined}
                    className={`eq-nav-link ${active ? "is-current" : ""}`}
                    onClick={(e) => handleNavigate(e, item.name)}
                  >
                    {item.label}
                  </a>
                </div>
              );
            })}
          </nav>

          <div className="eq-right-actions">
            <div
              className={`eq-nav-item ${settled ? "is-visible" : ""}`}
              style={{ transitionDelay: `${centerLinks.length * 80}ms` }}
            >
              <a
                href="#settings"
                aria-current={page === "settings" ? "page" : undefined}
                className={`eq-nav-link ${page === "settings" ? "is-current" : ""}`}
                onClick={(e) => handleNavigate(e, "settings")}
              >
                {t("settings")}
              </a>
            </div>
          </div>
        </div>

        {/* Mobile Topbar */}
        <div className="eq-container eq-mobile-bar">
          <a
            href="#overview"
            aria-label="Sensora"
            className="eq-mobile-logo"
            onClick={(e) => handleNavigate(e, "overview")}
          >
            <LogoIcon className="eq-mobile-logo-icon" />
            <LogoWordmark className="eq-mobile-logo-wordmark" />
          </a>

          <button
            type="button"
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-controls="eq-menu-drawer"
            className="eq-mobile-menu-btn"
          >
            {menuOpen ? t("close") : t("menu")}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Menu Drawer */}
      <div
        id="eq-menu-drawer"
        className={`eq-drawer ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className="eq-drawer-backdrop" aria-hidden="true" />

        <div className="eq-drawer-scroll">
          <div className="eq-container eq-drawer-mobile">
            <nav aria-label="Main" className="eq-drawer-mobile-nav">
              {allLinks.map((item, idx) => {
                const active = page === item.name;
                return (
                  <a
                    key={item.name}
                    href={`#${item.name}`}
                    tabIndex={menuOpen ? undefined : -1}
                    onClick={(e) => handleNavigate(e, item.name)}
                    aria-current={active ? "page" : undefined}
                    className={`eq-drawer-mobile-link ${active ? "is-current" : ""}`}
                    style={{
                      transitionDelay: menuOpen ? `${300 + idx * 60}ms` : "0ms",
                    }}
                  >
                    <span className="eq-drawer-mobile-num">0{idx + 1}</span>
                    <span className="eq-drawer-mobile-text">{item.label}</span>
                  </a>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}

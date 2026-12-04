import { useEffect, useRef, useState } from "react";

export default function Topbar({ page, setPage, t }) {
  const links = [
    { label: t("overview"), name: "overview" },
    { label: t("sensors"), name: "sensors" },
    { label: t("settings"), name: "settings" },
  ];

  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);

  // Hide on scroll down, show on scroll up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (Math.abs(y - lastY.current) > 6) {
        setHidden(y > lastY.current && y > 120);
        lastY.current = y;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll + close on Escape while the menu is open
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  const classes = [
    "topbar",
    scrolled && "is-scrolled",
    hidden && !menuOpen && "is-hidden",
    menuOpen && "is-open",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header className={classes}>
        <div className="topbar__inner">
          <a
            className="topbar__logo"
            href="#"
            aria-label="Sensora home"
            onClick={(event) => {
              event.preventDefault();
              setPage("overview");
              close();
            }}
          >
            <img className="topbar__mark" src="/download.svg" alt="" />
            <span className="topbar__wordmark">Sensora</span>
          </a>

          <nav className="topbar__nav" aria-label="Main">
            {links.map((link) => (
              <a
                key={link.name}
                className={`topbar__link ${page === link.name ? "active" : ""}`}
                href="#"
                onClick={(event) => {
                  event.preventDefault();
                  setPage(link.name);
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="topbar__actions">
            <button
              type="button"
              className="topbar__menu"
              aria-expanded={menuOpen}
              aria-controls="topbar-overlay"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      <div
        id="topbar-overlay"
        className={`overlay ${menuOpen ? "is-open" : ""}`}
        hidden={!menuOpen}
      >
        <nav className="overlay__nav" aria-label="Menu">
          {links.map((link, i) => (
            <a
              key={link.name}
              className="overlay__link"
              href="#"
              onClick={(event) => {
                event.preventDefault();
                setPage(link.name);
                close();
              }}
              style={{ "--i": i }}
            >
              {link.label}
            </a>
          ))}
        </nav>

      </div>
    </>
  );
}
function TopBar({ page, t }) {
  // Keep the breadcrumb title in sync with the selected dashboard page.
  const title = t(page === "sensors" ? "sensors" : page === "settings" ? "settings" : "overview");

  return (
    <header className="topbar">
      <div className="crumb">
        {t("workspace")} <span>/</span> <b>{title}</b>
      </div>
      <button className="bell" type="button" aria-label="Notifications">
        {/* Decorative notification icon; no notification behavior is wired yet. */}
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M10 21h4" />
        </svg>
        <i></i>
      </button>
    </header>
  );
}

export default TopBar;
function Sidebar({ page, setPage, t }) {
    // Prevent the placeholder link from navigating, then switch the selected page.
    const go = (name) => (e) => {
        e.preventDefault();
        setPage(name);
    };
    return (
        <aside className="sidebar">

            <div className="brand">
                <img id="brand-icon" src="download.svg" /> 
                CIS Challenge
            </div>

            <div className="workspace">
                TSYP
                <small>{t("mainWorkspace")}</small>
            </div>

            <div className="group-title">
                {t("workspace")}
            </div>

            <nav>
                {/* The active class follows the current page for the sidebar highlight. */}
                <a href="#" className={page === "overview" ? "active" : ""} onClick={go("overview")}>{t("overview")}</a>
                <a href="#" className={page === "sensors" ? "active" : ""} onClick={go("sensors")}>{t("sensors")}</a>
            </nav>

            <div className="group-title">
                {t("manage")}
            </div>

            <nav>
                <a href="#" className={page === "settings" ? "active" : ""} onClick={go("settings")}>
                    <img id="settings-icon" src="settings.png"/>
                    {t("settings")}
                </a>
            </nav>

        </aside>
    );
}

export default Sidebar;

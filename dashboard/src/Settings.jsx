function Settings({ theme, setTheme, language, setLanguage, t }) {
  const themeOptions = [
    { value: "dark", label: t("darkMode") },
    { value: "light", label: t("lightMode") },
  ];

  const languageOptions = [
    { value: "en", code: "EN", label: t("english") },
    { value: "fr", code: "FR", label: t("french") },
  ];

  return (
    <main className="settings-page">
      <header className="settings-header eq-appear-title">
        <h1>{t("settings")}</h1>
        <p className="settings-subtitle">{t("preferencesDescription")}</p>
      </header>

      <div className="settings-grid">
        <section className="card settings-card tone-appearance eq-appear" style={{ "--appear-delay": "80ms" }}>
          <div className="settings-card-head">
            <h2>{t("appearance")}</h2>
            <span className="settings-badge">
              {theme === "dark" ? t("darkMode") : t("lightMode")}
            </span>
          </div>
          <p className="settings-card-desc">{t("appearanceDescription")}</p>

          <div className="theme-options" role="radiogroup" aria-label={t("appearance")}>
            {themeOptions.map((option) => {
              const active = theme === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  className={`theme-option ${active ? "is-active" : ""}`}
                  onClick={() => setTheme(option.value)}
                >
                  <span className={`theme-preview is-${option.value}`} aria-hidden="true">
                    <span className="theme-preview-bar" />
                    <span className="theme-preview-cards">
                      <span />
                      <span />
                    </span>
                  </span>
                  <span className="option-row">
                    <span className="option-label">{option.label}</span>
                    <span className="option-check" aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="card settings-card tone-language eq-appear" style={{ "--appear-delay": "160ms" }}>
          <div className="settings-card-head">
            <h2>{t("language")}</h2>
            <span className="settings-badge">{language.toUpperCase()}</span>
          </div>
          <p className="settings-card-desc">{t("languageDescription")}</p>

          <div className="lang-options" role="radiogroup" aria-label={t("language")}>
            {languageOptions.map((option) => {
              const active = language === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  className={`lang-option ${active ? "is-active" : ""}`}
                  onClick={() => setLanguage(option.value)}
                >
                  <span className="lang-info">
                    <span className="lang-code">{option.code}</span>
                    <span className="option-label">{option.label}</span>
                  </span>
                  <span className="option-check" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}

export default Settings;

function Settings({ theme, setTheme, language, setLanguage, t }) {
  return (
    <main className="settings-page">
      <h1>{t("settings")}</h1>
      <section className="card settings-panel">
        <h2>{t("preferences")}</h2>
        <p className="settings-description">{t("preferencesDescription")}</p>

        <label className="settings-field">
          <span>{t("appearance")}</span>
          <select value={theme} onChange={(event) => setTheme(event.target.value)}>
            <option value="dark">{t("darkMode")}</option>
            <option value="light">{t("lightMode")}</option>
          </select>
        </label>

        <label className="settings-field">
          <span>{t("language")}</span>
          <select value={language} onChange={(event) => setLanguage(event.target.value)}>
            <option value="en">{t("english")}</option>
            <option value="fr">{t("french")}</option>
          </select>
        </label>
      </section>
    </main>
  );
}

export default Settings;

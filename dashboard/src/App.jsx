import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Topbar from "./Topbar.jsx";
import Centre from "./centre.jsx";
import Sensors from "./Sensors.jsx";  
import Home from "./Home.jsx";
import Settings from "./Settings.jsx";
import { getTranslation } from "./translations.js";

export default function App() {
  // The landing screen is shown first; navigation updates this value to switch views.
  const [page, setPage] = useState("home");
  const [selectedSensorId, setSelectedSensorId] = useState(null);
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem("sensora-theme");
    return savedTheme === "light" ? "light" : "dark";
  });
  const [language, setLanguage] = useState(() => {
    const savedLanguage = window.localStorage.getItem("sensora-language");
    return ["en", "fr"].includes(savedLanguage) ? savedLanguage : "en";
  });
  const t = (key, values) => getTranslation(language, key, values);

  // Keep the user's choices across reloads and expose the selected page language.
  useEffect(() => {
    window.localStorage.setItem("sensora-theme", theme);
    window.localStorage.setItem("sensora-language", language);
    document.documentElement.lang = language;
  }, [theme, language]);

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    if (nextPage !== "sensors") setSelectedSensorId(null);
  };

  // AnimatePresence waits for the current screen to exit before showing the next.
  return (
    <AnimatePresence mode="wait" initial={false}>
      {page === "home" ? (
        <Home key="home" onEnter={() => setPage("overview")} t={t} />
      ) : (
        <motion.div
          key="dashboard"
          className="app"
          data-theme={theme}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Animate the dashboard and wrap its shared navigation and header. */}
          <div className="main">
            <Topbar page={page} setPage={handlePageChange} t={t} />
            {/* Render only the content for the selected page. */}
            {page === "overview" && <Centre t={t} />}
            {page === "sensors" && (
              <Sensors
                t={t}
                sensorId={selectedSensorId}
                onSensorClick={setSelectedSensorId}
              />
            )}
            {page === "settings" && (
              <Settings
                theme={theme}
                setTheme={setTheme}
                language={language}
                setLanguage={setLanguage}
                t={t}
              />
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
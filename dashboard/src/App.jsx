import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Sidebar from "./Sidebar.jsx";
import TobBar from "./TobBar.jsx";
import Centre from "./centre.jsx";
import Sensors from "./Sensors.jsx";  
import Home from "./Home.jsx";
import Settings from "./Settings.jsx";
import { getTranslation } from "./translations.js";

export default function App() {
  // The landing screen is shown first; navigation updates this value to switch views.
  const [page, setPage] = useState("home");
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
          initial={{ opacity: 0, y: 22, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Animate the dashboard and wrap its shared navigation and header. */}
          <Sidebar page={page} setPage={setPage} t={t} />
          <div className="main">
            <TobBar page={page} t={t} />
            {/* Render only the content for the selected page. */}
            {page === "overview" && <Centre t={t} />}
            {page === "sensors" && <Sensors t={t} />}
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
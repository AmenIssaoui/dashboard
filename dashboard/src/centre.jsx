import { useEffect, useState } from "react";
import StateChanges from "./StateChanges.jsx";

function StatCard({ title, value, note, tone, className, delay, ratio }) {
  const toneKey = tone || className || "connected";

  return (
    <div
      className={`card stat ${tone || ""} ${className || ""} eq-appear`}
      style={{ "--appear-delay": delay }}
    >
      <div className="stat-head">
        <span className="stat-label">{title}</span>
        <span className={`stat-badge ${toneKey}`} aria-hidden="true">
          <span className="stat-dot" />
          {typeof ratio === "number" ? `${ratio}%` : null}
        </span>
      </div>
      <strong className="stat-value">{value}</strong>
      <span className="n">{note}</span>
    </div>
  );
}

export default function Centre({ t }) {
  // Keep sensor records and request errors so the page can render either state.
  const [sensors, setSensors] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Load the current sensor list once when the Overview page mounts.
    fetch("/data/sensors.json")
      .then((res) => {
        if (!res.ok) throw new Error("File not found (" + res.status + ")");
        return res.json();
      })
      .then((data) => setSensors(data))
      .catch((err) => setError(err.message));
  }, []); // [] = run once, when the page opens

  if (error) return <p>{t("loadSensorsError", { error })}</p>;

  // Count sensors in each state for the summary cards.
  const total = sensors.length;
  const count = (state) => sensors.filter((s) => s.state === state).length;
  const pct = (n) => (total > 0 ? Math.round((n / total) * 100) : 0);

  const trustedCount = count("trusted");
  const suspiciousCount = count("suspicious");
  const quarantinedCount = count("quarantined");

  return (
    <main className="centre">
      <h1 className="eq-appear-title">{t("overview")}</h1>
      <div className="cards">
        {/* The first card shows all sensors; the others summarize each trust state. */}
        <StatCard
          className="connected"
          title={t("connectedSensors")}
          value={total}
          note={t("demoRun")}
          delay="80ms"
        />
        <StatCard
          title={t("trustedSensors")}
          value={trustedCount}
          note={t("verifiedApproved")}
          tone="trusted"
          ratio={pct(trustedCount)}
          delay="160ms"
        />
        <StatCard
          title={t("suspiciousSensors")}
          value={suspiciousCount}
          note={t("requiresInvestigation")}
          tone="suspicious"
          ratio={pct(suspiciousCount)}
          delay="240ms"
        />
        <StatCard
          title={t("quarantinedSensors")}
          value={quarantinedCount}
          note={t("isolatedNetwork")}
          tone="quarantined"
          ratio={pct(quarantinedCount)}
          delay="320ms"
        />
      </div>
      {/* Show the detailed history beneath the high-level counts. */}
      <StateChanges t={t} />
    </main>
  );
}

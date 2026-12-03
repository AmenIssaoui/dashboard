import { useEffect, useState } from "react";
import StateChanges from "./StateChanges.jsx";

function StatCard({ title, value, note, tone, className }) {
  // Display one metric with optional visual tone and custom styling.
  return (
    <div className={"card stat " + (tone || "") + " " + (className || "")}>
      <span>{title}</span>
      <strong>{value}</strong>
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
  const count = (state) => sensors.filter((s) => s.state === state).length;

  return (
    <main className="centre">
      <h1>{t("overview")}</h1>
      <br />
      <div className="cards">
        {/* The first card shows all sensors; the others summarize each trust state. */}
        <StatCard className="connected" title={t("connectedSensors")} value={sensors.length} note={t("demoRun")} />
        <StatCard title={t("trustedSensors")} value={count("trusted")} note={t("verifiedApproved")} tone="trusted" />
        <StatCard title={t("suspiciousSensors")} value={count("suspicious")} note={t("requiresInvestigation")} tone="suspicious" />
        <StatCard title={t("quarantinedSensors")} value={count("quarantined")} note={t("isolatedNetwork")} tone="quarantined" />
      </div>
      {/* Show the detailed history beneath the high-level counts. */}
       <StateChanges t={t} />
    </main>
    
  );
}

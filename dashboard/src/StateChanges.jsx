import { useEffect, useState } from "react";
import { translateCause, translateExplanation } from "./translations.js";

const ICON = { trusted: "●", suspicious: "▲", quarantined: "■" };

function StateChip({ state, t }) {
  // Pair the state label with its matching symbol and CSS color.
  return <span className={"chip " + state}>{ICON[state]} {t(state)}</span>;
}

export default function StateChanges({ t }) {
  // Store the combined history rows and any loading error.
  const [changes, setChanges] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        // Load the sensor index first, then fetch each sensor's decision history.
        const res = await fetch("data/sensors.json");
        if (!res.ok) throw new Error("sensors.json: " + res.status);
        const sensors = await res.json();

        const histories = await Promise.all(
          sensors.map(async (s) => {
            const r = await fetch("decisions/" + s.sensor_id + ".json");
            if (!r.ok) throw new Error("decisions/" + s.sensor_id + ".json: " + r.status);
            return r.json();
          })
        );
        // Keep only actual state transitions and place the newest ones first.
        const all = histories
          .flat()
          .filter((d) => d.state !== d.previous_state)
          .sort((a, b) => b.ts.localeCompare(a.ts));

        setChanges(all);
      } catch (err) {
        setError(err.message);
      }
    }
    load();
  }, []);

  if (error) return <p>{t("loadChangesError", { error })}</p>;

  // Render the most recent ten transitions while keeping the total count visible.
  return (
    <section className="card panel">
      <h2>{t("latestStateChanges")}</h2>
      <div className="scroll">
        <table>
          <thead>
            <tr style={{ textAlign: "center" }}>
              <th style={{ width: "150px" }}>{t("timeUtc")}</th>
              <th>{t("sensor")}</th>
              <th style={{ width: "300px" }}>{t("change")}</th>
              <th style={{ width: "150px" }}>{t("cause")}</th>
              <th>{t("explanation")}</th>
            </tr>
          </thead>
          <tbody>
            {changes.slice(0, 10).map((d) => (
              <tr key={d.sensor_id + d.ts}>
                <td>{d.ts.slice(0, 16).replace("T", " ")}</td>
                <td>{d.sensor_id}</td>
                <td style={{ width: "300px", textAlign: "center" }}>
                  <StateChip state={d.previous_state} t={t} /> → <StateChip state={d.state} t={t} />
                </td>
                <td style={{ textAlign: "center" }}>{translateCause(d.cause, t)}</td>
                <td>{translateExplanation(d.explanation, t)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted">{t("changesSummary", { shown: Math.min(10, changes.length), total: changes.length })}</p>
    </section>
  );
}
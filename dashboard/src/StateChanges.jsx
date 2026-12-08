import { useEffect, useState } from "react";
import { translateCause, translateExplanation } from "./translations.js";

const ICON = { trusted: "●", suspicious: "▲", quarantined: "■" };
const FILTERS = ["all", "trusted", "suspicious", "quarantined"];

function StateChip({ state, t }) {
  // Pair the state label with its matching symbol and CSS color.
  return (
    <span className={`chip ${state}`}>
      <span className="chip-icon" aria-hidden="true">{ICON[state]}</span>
      <span>{t(state)}</span>
    </span>
  );
}

export default function StateChanges({ t }) {
  // Store the combined history rows, active filter, and any loading error.
  const [changes, setChanges] = useState([]);
  const [filter, setFilter] = useState("all");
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

  const filtered = filter === "all" ? changes : changes.filter((d) => d.state === filter);
  const visible = filtered.slice(0, 10);

  return (
    <section className="card panel eq-appear" style={{ "--appear-delay": "400ms" }}>
      <div className="panel-header">
        <div>
          <h2>{t("latestStateChanges")}</h2>
          <p className="panel-subtitle">
            {t("changesSummary", { shown: visible.length, total: filtered.length })}
          </p>
        </div>

        <div className="panel-filters" role="group" aria-label={t("latestStateChanges")}>
          {FILTERS.map((key) => (
            <button
              key={key}
              type="button"
              className={`filter-pill ${key !== "all" ? `tone-${key}` : ""} ${filter === key ? "is-active" : ""}`}
              onClick={() => setFilter(key)}
            >
              {t(key)}
            </button>
          ))}
        </div>
      </div>

      <div className="scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th className="col-time">{t("timeUtc")}</th>
              <th className="col-sensor">{t("sensor")}</th>
              <th className="col-change">{t("change")}</th>
              <th className="col-cause">{t("cause")}</th>
              <th className="col-explanation">{t("explanation")}</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((d, idx) => (
              <tr
                key={`${filter}-${d.sensor_id}-${d.ts}`}
                className="eq-appear-row"
                style={{ "--appear-delay": `${filter === "all" ? 460 + idx * 40 : idx * 35}ms` }}
              >
                <td className="col-time">{d.ts.slice(0, 16).replace("T", " ")}</td>
                <td className="col-sensor">
                  <span className="sensor-id">{d.sensor_id}</span>
                </td>
                <td className="col-change">
                  <span className="change-flow">
                    <StateChip state={d.previous_state} t={t} />
                    <span className="change-arrow" aria-hidden="true">→</span>
                    <StateChip state={d.state} t={t} />
                  </span>
                </td>
                <td className="col-cause">
                  <span className={`cause-pill ${d.cause || "none"}`}>
                    {translateCause(d.cause, t)}
                  </span>
                </td>
                <td className="col-explanation">{translateExplanation(d.explanation, t)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

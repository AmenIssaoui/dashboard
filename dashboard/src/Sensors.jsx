import { useEffect, useMemo, useState } from "react";

const HISTORY_PAGE_SIZE = 5;

async function loadJson(path, signal) {
    const res = await fetch(path, { signal });
    if (!res.ok) throw new Error(path + ": HTTP " + res.status);
    return res.json();
}

function formatTime(ts) {
    return ts ? ts.slice(0, 16).replace("T", " ") + " UTC" : "—";
}

function StateBadge({ state }) {
    return <span className={"chip " + (state || "")}>{state || "unknown"}</span>;
}

function TrustScore({ value }) {
    const score = Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0;
    return (
        <span className="sensor-trust">
            <span>{Number.isFinite(value) ? value.toFixed(2) : "—"}</span>
            <span className="trust-track" aria-hidden="true">
                <span style={{ width: score * 100 + "%" }} />
            </span>
        </span>
    );
}

function ValueChart({ decisions, variable }) {
    const points = decisions.flatMap((decision) => {
        const evidence = decision.evidence?.find((item) => item.variable === variable);
        if (!evidence || !Number.isFinite(evidence.raw_value) || !Number.isFinite(evidence.released_value)) return [];
        return [{ ts: decision.ts, raw: evidence.raw_value, released: evidence.released_value, alert: evidence.alert }];
    });

    if (!points.length) return <p className="muted">No values are available for this quantity.</p>;

    const allValues = points.flatMap((point) => [point.raw, point.released]);
    const low = Math.min(...allValues);
    const high = Math.max(...allValues);
    const range = high - low || 1;
    const x = (index) => points.length === 1 ? 320 : 42 + (index / (points.length - 1)) * 550;
    const y = (value) => 18 + ((high - value) / range) * 145;
    const path = (key) => points.map((point, index) => (index ? "L" : "M") + x(index) + " " + y(point[key])).join(" ");

    return (
        <>
            <div className="sensor-chart-legend" aria-label="Chart legend">
                <span><i className="legend-raw" /> Raw value</span>
                <span><i className="legend-released" /> Released value</span>
                <span><i className="legend-alert" /> Layer 3 alert</span>
            </div>
            <div className="sensor-chart">
                <svg viewBox="0 0 620 205" role="img" aria-label={"Raw and released values for " + variable + " over time"}>
                    <line x1="42" y1="18" x2="42" y2="163" />
                    <line x1="42" y1="163" x2="592" y2="163" />
                    <text x="40" y="12">{high.toFixed(2)}</text>
                    <text x="40" y="182">{low.toFixed(2)}</text>
                    <path className="chart-raw" d={path("raw")} />
                    <path className="chart-released" d={path("released")} />
                    {points.map((point, index) => point.alert ? (
                        <circle
                            key={point.ts}
                            className="chart-alert"
                            cx={x(index)}
                            cy={y(point.raw)}
                            r="4"
                            aria-label={"Layer 3 alert at " + formatTime(point.ts)}
                        />
                    ) : null)}
                    <text x="42" y="198">{formatTime(points[0].ts)}</text>
                    <text x="592" y="198" textAnchor="end">{formatTime(points[points.length - 1].ts)}</text>
                </svg>
            </div>
            <p className="muted">
                Showing {points.length} readings; alert markers identify decisions with a Layer 3 alert.
            </p>
        </>
    );
}

function TrustChart({ decisions }) {
    const points = decisions
        .filter((decision) => Number.isFinite(decision.trust_score))
        .map((decision) => decision.trust_score);
    if (!points.length) return <p className="muted">No trust history is available.</p>;

    const x = (index) => points.length === 1 ? 320 : 24 + (index / (points.length - 1)) * 572;
    const y = (value) => 160 - Math.min(1, Math.max(0, value)) * 140;
    const path = points.map((value, index) => (index ? "L" : "M") + x(index) + " " + y(value)).join(" ");

    return (
        <div className="sensor-chart">
            <svg viewBox="0 0 620 190" role="img" aria-label="Trust score over time">
                <line x1="24" y1="20" x2="24" y2="160" />
                <line x1="24" y1="160" x2="596" y2="160" />
                <text x="4" y="24">1.0</text>
                <text x="4" y="164">0.0</text>
                <path className="chart-trust" d={path} />
                <text x="24" y="185">{formatTime(decisions[0]?.ts)}</text>
                <text x="596" y="185" textAnchor="end">{formatTime(decisions[decisions.length - 1]?.ts)}</text>
            </svg>
        </div>
    );
}

function Sensors({ sensorId, onSensorClick }) {
    const [sensors, setSensors] = useState([]);
    const [sensor, setSensor] = useState(null);
    const [history, setHistory] = useState([]);
    const [historyPage, setHistoryPage] = useState(0);
    const [variable, setVariable] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();
        setLoading(true);
        setError(null);
        setSensor(null);
        setHistory([]);
        setHistoryPage(0);

        async function loadSensors() {
            try {
                const records = await loadJson("/data/sensors.json", controller.signal);
                if (!Array.isArray(records)) throw new Error("sensors.json must contain a list of sensors");
                setSensors(records);

                if (sensorId) {
                    const selected = records.find((item) => item.sensor_id === sensorId);
                    if (!selected) throw new Error("Sensor " + sensorId + " was not found in sensors.json");
                    const decisionsPath = "/decisions/" + encodeURIComponent(sensorId) + ".json";
                    const decisions = await loadJson(decisionsPath, controller.signal);
                    if (!Array.isArray(decisions)) throw new Error(decisionsPath + " must contain a list of decisions");
                    const chronological = decisions.slice().sort((a, b) => a.ts.localeCompare(b.ts));
                    setSensor(selected);
                    setHistory(chronological);
                    setVariable(chronological.flatMap((decision) => decision.evidence || [])[0]?.variable || "");
                }
            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err instanceof Error ? err.message : String(err));
                }
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }

        loadSensors();
        return () => controller.abort();
    }, [sensorId]);

    const newestFirst = useMemo(() => history.slice().reverse(), [history]);
    const historyPageCount = Math.ceil(newestFirst.length / HISTORY_PAGE_SIZE);
    const visibleHistory = newestFirst.slice(
        historyPage * HISTORY_PAGE_SIZE,
        (historyPage + 1) * HISTORY_PAGE_SIZE
    );

    if (loading) {
        return <main className="sensors"><p className="eq-appear" role="status">Loading sensor data…</p></main>;
    }
    if (error) {
        return <main className="sensors"><p className="notice error-notice eq-appear" role="alert">Could not load sensor data: {error}</p></main>;
    }
    if (sensorId && !sensor) {
        return <main className="sensors"><p className="eq-appear" role="status">Loading sensor details…</p></main>;
    }

    if (!sensorId) {
        return (
            <main className="sensors">
                <h1 className="eq-appear-title">Sensors</h1>
                <p className="sensor-page-intro eq-appear" style={{ "--appear-delay": "80ms" }}>Select a sensor to inspect its measurements and decision history.</p>
                {sensors.length === 0 ? (
                    <p className="notice loading-notice eq-appear" style={{ "--appear-delay": "160ms" }}>No sensors are available.</p>
                ) : (
                    <div className="sensor-index">
                        {sensors.map((item, index) => (
                            <button
                                type="button"
                                className="card sensor-index-card eq-appear"
                                key={item.sensor_id}
                                style={{ "--appear-delay": `${160 + index * 80}ms` }}
                                onClick={() => onSensorClick?.(item.sensor_id)}
                            >
                                <span className="sensor-index-title">{item.sensor_id}</span>
                                <span>State: <StateBadge state={item.state} /></span>
                                <span>Trust score: <TrustScore value={item.trust_score} /></span>
                                <span>Updated: {formatTime(item.ts)}</span>
                            </button>
                        ))}
                    </div>
                )}
            </main>
        );
    }

    const current = history[history.length - 1] || sensor;
    const variables = Array.from(new Set(history.flatMap((decision) => (decision.evidence || []).map((item) => item.variable))));

    return (
        <main className="sensors">
            <button type="button" className="sensor-back eq-appear" onClick={() => onSensorClick?.(null)}>
                <span className="sensor-back-arrow" aria-hidden="true">←</span>
                <span>Back to sensors</span>
            </button>
            <h1 className="eq-appear-title">Sensor details</h1>
            <section className="card sensor-detail eq-appear" style={{ "--appear-delay": "80ms" }}>
                <div className="sensor-heading">
                    <h2>{sensor.sensor_id}</h2>
                    <StateBadge state={current.state} />
                </div>
                <div className="sensor-summary-grid">
                    <div><span className="sensor-summary-label">Current trust score</span><TrustScore value={current.trust_score} /></div>
                    <div><span className="sensor-summary-label">Alerts (short window)</span><strong>{current.alert_count_short ?? 0}</strong></div>
                    <div><span className="sensor-summary-label">Alerts (long window)</span><strong>{current.alert_count_long ?? 0}</strong></div>
                    <div><span className="sensor-summary-label">Last decision</span><strong>{formatTime(current.ts)}</strong></div>
                </div>
                {current.explanation && <p className="sensor-explanation">{current.explanation}</p>}
            </section>

            <section className="card sensor-panel eq-appear" style={{ "--appear-delay": "160ms" }}>
                <div className="sensor-panel-heading">
                    <div>
                        <h2>Measurements over time</h2>
                        <p className="muted">Raw and released values from the decision evidence.</p>
                    </div>
                    <label className="sensor-variable-select">
                        Quantity
                        <select value={variable} onChange={(event) => setVariable(event.target.value)}>
                            {variables.map((item) => <option key={item} value={item}>{item}</option>)}
                        </select>
                    </label>
                </div>
                <ValueChart decisions={history} variable={variable} />
            </section>

            <section className="card sensor-panel eq-appear" style={{ "--appear-delay": "240ms" }}>
                <h2>Trust score over time</h2>
                <p className="muted">Decision history is ordered from oldest to newest.</p>
                <TrustChart decisions={history} />
            </section>

            <section className="card sensor-panel decision-history-card eq-appear" style={{ "--appear-delay": "320ms" }}>
                <h2>Decision history</h2>
                <div className="sensor-history-list">
                    {visibleHistory.map((decision) => (
                        <article className="sensor-history-entry" key={decision.sensor_id + decision.ts}>
                            <div><span className="sensor-history-label">Time</span><strong>{formatTime(decision.ts)}</strong></div>
                            <div><span className="sensor-history-label">State</span><StateBadge state={decision.state} /></div>
                            <div><span className="sensor-history-label">Trust</span><TrustScore value={decision.trust_score} /></div>
                            <div>
                                <span className="sensor-history-label">Layer 3 alerts</span>
                                <strong>{decision.alert_count_short ?? 0} short / {decision.alert_count_long ?? 0} long</strong>
                            </div>
                            <div><span className="sensor-history-label">Cause / category</span><strong>{decision.cause || "None"} / {decision.category || "—"}</strong></div>
                            <p>{decision.explanation || "No explanation provided."}</p>
                        </article>
                    ))}
                </div>
                {historyPageCount > 1 && (
                    <nav className="sensor-history-pagination" aria-label="Decision history pages">
                        <button
                            type="button"
                            onClick={() => setHistoryPage((page) => Math.max(0, page - 1))}
                            disabled={historyPage === 0}
                        >
                            ← Previous
                        </button>
                        <span>Page {historyPage + 1} of {historyPageCount}</span>
                        <button
                            type="button"
                            onClick={() => setHistoryPage((page) => Math.min(historyPageCount - 1, page + 1))}
                            disabled={historyPage === historyPageCount - 1}
                        >
                            Next →
                        </button>
                    </nav>
                )}
            </section>
        </main>
    );
}

export default Sensors;

const translations = {
  en: {
    landingEyebrow: "INTELLIGENT SENSOR NETWORK",
    landingAria: "Enter the Sensora dashboard",
    landingConnecting: "CONNECTING TO NETWORK...",
    landingPrompt: "PRESS SENSORA TO ENTER",
    landingFooter: "SENSOR TRUST MONITOR",
    mainWorkspace: "Main workspace",
    workspace: "Workspace",
    manage: "Manage",
    overview: "Overview",
    sensors: "Sensors",
    settings: "Settings",
    menu: "Menu",
    close: "Close",
    preferences: "Preferences",
    preferencesDescription: "Choose how Sensora looks and which language it uses.",
    appearance: "Appearance",
    appearanceDescription: "Switch between dark and light surface palettes.",
    darkMode: "Dark mode",
    lightMode: "Light mode",
    language: "Language",
    languageDescription: "Choose the display language for labels and alerts.",
    english: "English",
    french: "French",
    connectedSensors: "Connected sensors",
    demoRun: "In the demo run",
    trustedSensors: "Trusted sensors",
    verifiedApproved: "Verified and approved",
    suspiciousSensors: "Suspicious sensors",
    requiresInvestigation: "Requires investigation",
    quarantinedSensors: "Quarantined sensors",
    isolatedNetwork: "Isolated from the network",
    latestStateChanges: "Latest state changes",
    timeUtc: "Time (UTC)",
    sensor: "Sensor",
    change: "Change",
    cause: "Cause",
    explanation: "Explanation",
    none: "none",
    all: "All",
    changesSummary: "Showing {shown} of {total} changes",
    sensorsPageDescription: "This is the Sensors page.",
    loadSensorsError: "Could not load sensors: {error}",
    sensorFleetDescription: "Prioritized by sensor state and trust score.",
    totalSensors: "Total sensors",
    needsAttention: "Needs attention",
    sensorsWithAlerts: "Sensors with alerts",
    sensorSummary: "Sensor fleet summary",
    sensorControls: "Sensor search, filters, and sorting",
    searchSensors: "Search",
    sensorSearchPlaceholder: "Search by sensor ID",
    filterByState: "Filter by state",
    sortBy: "Sort by",
    attentionFirst: "Attention first",
    sortByName: "Sensor name",
    lowestTrust: "Lowest trust",
    latestUpdate: "Latest update",
    sensorResultsCount: "Showing {shown} of {total} sensors",
    stateLabel: "State",
    trustScore: "Trust score",
    alertWindows: "Alerts (short / long)",
    updated: "Last updated",
    noSensorsMatch: "No sensors match these filters.",
    noSensorsAvailable: "No sensors are available.",
    loadingSensorData: "Loading sensor data…",
    sensorNotFound: "Sensor {id} was not found.",
    openSensorDetails: "Open details for {id}",
    backToSensors: "Back to sensors",
    sensorDetails: "Sensor details",
    loadChangesError: "Could not load state changes: {error}",
    causeAnomaly: "anomaly",
    causeProvenance: "provenance",
    eventReference: "event {id}",
    explanationLayerOne: "Layer 1 rejected {details}; {failures} provenance failure(s) in the last {ticks} tick(s).",
    explanationProvenanceValid: "Provenance valid and no Layer 3 alert.",
    explanationSignatureAlert: "Signature valid but Layer 3 alerted on {field} (authentic but suspicious: possible physical spoofing or compromised node).",
    explanationAlertedTicks: "Alerted ticks: {suspiciousCount}/{suspiciousWindow} (suspicious at {suspiciousThreshold}), {quarantineCount}/{quarantineWindow} (quarantine at {quarantineThreshold}).",
    explanationStateChange: "State {previous} → {next}.",
    explanationProvenanceQuarantine: "Provenance quarantine: an analyst must release this sensor.",
    explanationReleasedEstimate: "Released neighbour-median estimate for {fields}; raw value kept.",
    trusted: "trusted",
    suspicious: "suspicious",
    quarantined: "quarantined",
  },
  fr: {
    landingEyebrow: "RÉSEAU INTELLIGENT DE CAPTEURS",
    landingAria: "Entrer dans le tableau de bord Sensora",
    landingConnecting: "CONNEXION AU RÉSEAU...",
    landingPrompt: "CLIQUEZ SUR SENSORA POUR ENTRER",
    landingFooter: "SURVEILLANCE DE LA FIABILITÉ DES CAPTEURS",
    mainWorkspace: "Espace de travail principal",
    workspace: "Espace de travail",
    manage: "Gestion",
    overview: "Vue d’ensemble",
    sensors: "Capteurs",
    settings: "Paramètres",
    menu: "Menu",
    close: "Fermer",
    preferences: "Préférences",
    preferencesDescription: "Choisissez l’apparence de Sensora et sa langue.",
    appearance: "Apparence",
    appearanceDescription: "Basculez entre les palettes sombre et claire.",
    darkMode: "Mode sombre",
    lightMode: "Mode clair",
    language: "Langue",
    languageDescription: "Choisissez la langue d’affichage des libellés et alertes.",
    english: "Anglais",
    french: "Français",
    connectedSensors: "Capteurs connectés",
    demoRun: "Pendant la démonstration",
    trustedSensors: "Capteurs fiables",
    verifiedApproved: "Vérifiés et approuvés",
    suspiciousSensors: "Capteurs suspects",
    requiresInvestigation: "À examiner",
    quarantinedSensors: "Capteurs en quarantaine",
    isolatedNetwork: "Isolés du réseau",
    latestStateChanges: "Derniers changements d’état",
    timeUtc: "Heure (UTC)",
    sensor: "Capteur",
    change: "Changement",
    cause: "Cause",
    explanation: "Explication",
    none: "aucune",
    all: "Tous",
    changesSummary: "{shown} changement(s) affiché(s) sur {total}",
    sensorsPageDescription: "Voici la page des capteurs.",
    loadSensorsError: "Impossible de charger les capteurs : {error}",
    sensorFleetDescription: "Capteurs classés par état et score de confiance.",
    totalSensors: "Total des capteurs",
    needsAttention: "À examiner",
    sensorsWithAlerts: "Capteurs en alerte",
    sensorSummary: "Résumé du parc de capteurs",
    sensorControls: "Recherche, filtres et tri des capteurs",
    searchSensors: "Rechercher",
    sensorSearchPlaceholder: "Rechercher par identifiant",
    filterByState: "Filtrer par état",
    sortBy: "Trier par",
    attentionFirst: "Priorité aux alertes",
    sortByName: "Nom du capteur",
    lowestTrust: "Confiance la plus faible",
    latestUpdate: "Mise à jour la plus récente",
    sensorResultsCount: "{shown} capteur(s) affiché(s) sur {total}",
    stateLabel: "État",
    trustScore: "Score de confiance",
    alertWindows: "Alertes (courte / longue)",
    updated: "Dernière mise à jour",
    noSensorsMatch: "Aucun capteur ne correspond à ces filtres.",
    noSensorsAvailable: "Aucun capteur disponible.",
    loadingSensorData: "Chargement des données des capteurs…",
    sensorNotFound: "Capteur {id} introuvable.",
    openSensorDetails: "Ouvrir les détails de {id}",
    backToSensors: "Retour aux capteurs",
    sensorDetails: "Détails du capteur",
    loadChangesError: "Impossible de charger les changements d’état : {error}",
    causeAnomaly: "anomalie",
    causeProvenance: "provenance",
    eventReference: "événement {id}",
    explanationLayerOne: "La couche 1 a rejeté {details} ; {failures} échec(s) de provenance au cours des {ticks} derniers cycles.",
    explanationProvenanceValid: "Provenance valide et aucune alerte de la couche 3.",
    explanationSignatureAlert: "Signature valide, mais la couche 3 a détecté une alerte sur {field} (donnée authentique mais suspecte : usurpation physique possible ou nœud compromis).",
    explanationAlertedTicks: "Cycles en alerte : {suspiciousCount}/{suspiciousWindow} (suspect à {suspiciousThreshold}), {quarantineCount}/{quarantineWindow} (mise en quarantaine à {quarantineThreshold}).",
    explanationStateChange: "État : {previous} → {next}.",
    explanationProvenanceQuarantine: "Quarantaine de provenance : un analyste doit libérer ce capteur.",
    explanationReleasedEstimate: "Estimation médiane des voisins libérée pour {fields} ; la valeur brute a été conservée.",
    trusted: "fiable",
    suspicious: "suspect",
    quarantined: "en quarantaine",
  },
};

export function getTranslation(language, key, values = {}) {
  const template = translations[language]?.[key] ?? translations.en[key] ?? key;
  return template.replace(/\{(\w+)\}/g, (_, name) => values[name] ?? `{${name}}`);
}

export function translateCause(cause, t) {
  if (!cause) return t("none");

  const keys = {
    anomaly: "causeAnomaly",
    provenance: "causeProvenance",
  };
  return keys[cause] ? t(keys[cause]) : cause;
}

export function translateExplanation(explanation, t) {
  if (typeof explanation !== "string" || !explanation) return explanation;

  let remaining = explanation.trim();
  const parts = [];
  const consume = (pattern, render) => {
    const match = remaining.match(pattern);
    if (!match) return false;
    parts.push(render(match));
    remaining = remaining.slice(match[0].length).trimStart();
    return true;
  };

  consume(/^Layer 1 rejected ([^;]+); (\d+) provenance failure\(s\) in the last (\d+) tick\(s\)\./, (match) => {
    const event = match[1].match(/^(.*?) \(event (\d+)\)$/);
    const details = event
      ? `${event[1]} (${t("eventReference", { id: event[2] })})`
      : match[1];
    return t("explanationLayerOne", { details, failures: match[2], ticks: match[3] });
  });
  if (parts.length === 0) {
    consume(/^Provenance valid and no Layer 3 alert\./, () => t("explanationProvenanceValid"));
  }
  if (parts.length === 0) {
    consume(/^Signature valid but Layer 3 alerted on ([^(]+) \(authentic but suspicious: possible physical spoofing or compromised node\)\./, (match) =>
      t("explanationSignatureAlert", { field: match[1] })
    );
  }
  consume(/^Alerted ticks: (\d+)\/(\d+) \(suspicious at (\d+)\), (\d+)\/(\d+) \(quarantine at (\d+)\)\./, (match) =>
    t("explanationAlertedTicks", {
      suspiciousCount: match[1],
      suspiciousWindow: match[2],
      suspiciousThreshold: match[3],
      quarantineCount: match[4],
      quarantineWindow: match[5],
      quarantineThreshold: match[6],
    })
  );
  consume(/^State (trusted|suspicious|quarantined) -> (trusted|suspicious|quarantined)\./, (match) =>
    t("explanationStateChange", { previous: t(match[1]), next: t(match[2]) })
  );
  consume(/^Provenance quarantine: an analyst must release this sensor\./, () => t("explanationProvenanceQuarantine"));
  consume(/^Released neighbour-median estimate for (.+); raw value kept\./, (match) =>
    t("explanationReleasedEstimate", { fields: match[1] })
  );

  return remaining ? explanation : parts.join(" ");
}

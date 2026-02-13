import React, { useState, useMemo } from "react";
import "./App.css";

const timeZones = [
  { value: "Europe/Paris", label: "France (Europe/Paris)", continent: "Europe" },
  { value: "Asia/Bangkok", label: "Thaïlande (Asia/Bangkok)", continent: "Asie" },
  { value: "America/New_York", label: "États-Unis (Est) (America/New_York)", continent: "Amérique" },
  { value: "America/Los_Angeles", label: "États-Unis (Ouest) (America/Los_Angeles)", continent: "Amérique" },
  { value: "Asia/Tokyo", label: "Japon (Asia/Tokyo)", continent: "Asie" },
  { value: "Australia/Sydney", label: "Australie (Australia/Sydney)", continent: "Océanie" },
  { value: "Africa/Cairo", label: "Égypte (Africa/Cairo)", continent: "Afrique" },
  { value: "Europe/London", label: "Royaume-Uni (Europe/London)", continent: "Europe" },
  { value: "Europe/Berlin", label: "Allemagne (Europe/Berlin)", continent: "Europe" },
  { value: "Asia/Dubai", label: "Émirats Arabes Unis (Asia/Dubai)", continent: "Asie" },
];

// Formate une date dans un fuseau horaire spécifique
function getDateInTimeZone(
  date: Date,
  timeZone: string,
): { date: string; time: string; full: string } {
  const formatterDate = new Intl.DateTimeFormat("fr-FR", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  const formatterTime = new Intl.DateTimeFormat("fr-FR", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const formatterFull = new Intl.DateTimeFormat("fr-FR", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  return {
    date: formatterDate.format(date),
    time: formatterTime.format(date),
    full: formatterFull.format(date),
  };
}

// Obtient le décalage en minutes d'un fuseau horaire par rapport à UTC
function getTimezoneOffsetMinutes(date: Date, timeZone: string): number {
  const tzFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const utcFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const tzParts = tzFormatter.formatToParts(date);
  const utcParts = utcFormatter.formatToParts(date);

  const getPart = (
    parts: Intl.DateTimeFormatPart[],
    type: Intl.DateTimeFormatPartTypes,
  ) => parseInt(parts.find((p) => p.type === type)?.value || "0");

  const tzDate = new Date(
    getPart(tzParts, "year"),
    getPart(tzParts, "month") - 1,
    getPart(tzParts, "day"),
    getPart(tzParts, "hour"),
    getPart(tzParts, "minute"),
  );

  const utcDate = new Date(
    getPart(utcParts, "year"),
    getPart(utcParts, "month") - 1,
    getPart(utcParts, "day"),
    getPart(utcParts, "hour"),
    getPart(utcParts, "minute"),
  );

  return (tzDate.getTime() - utcDate.getTime()) / 60000;
}

// Formate une date pour l'input datetime-local
function formatDateTimeLocal(date: Date, timeZone: string): string {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value || "00";

  return `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}`;
}

// Converti une date/heure d'un fuseau vers un autre
function convertTimeZone(dateStr: string, fromTz: string, toTz: string) {
  const [yyyy, mm, dd, hh, min] = [
    Number(dateStr.slice(0, 4)),
    Number(dateStr.slice(5, 7)),
    Number(dateStr.slice(8, 10)),
    Number(dateStr.slice(11, 13)),
    Number(dateStr.slice(14, 16)),
  ];

  // Créer une date UTC avec les valeurs entrées
  const utcDate = new Date(Date.UTC(yyyy, mm - 1, dd, hh, min));

  // Obtenir le décalage du fuseau source
  const offset = getTimezoneOffsetMinutes(utcDate, fromTz);

  // Ajuster la date UTC en soustrayant le décalage
  // Si le fuseau est UTC+1, offset = +60, et on veut 14:00 dans ce fuseau,
  // on doit avoir 13:00 UTC, donc on soustrait 60 minutes
  const adjustedDate = new Date(utcDate.getTime() - offset * 60000);

  return {
    source: getDateInTimeZone(adjustedDate, fromTz),
    target: getDateInTimeZone(adjustedDate, toTz),
  };
}

const App: React.FC = () => {
  const [sourceDate, setSourceDate] = useState(() => {
    const now = new Date();
    return formatDateTimeLocal(now, "Europe/Paris");
  });

  const [sourceTz, setSourceTz] = useState("Europe/Paris");
  const [targetTz, setTargetTz] = useState("Asia/Bangkok");
  const [searchSource, setSearchSource] = useState("");
  const [searchTarget, setSearchTarget] = useState("");

  const filteredSourceTz = useMemo(() => {
    return timeZones.filter(tz => 
      tz.label.toLowerCase().includes(searchSource.toLowerCase()) || 
      tz.continent.toLowerCase().includes(searchSource.toLowerCase())
    );
  }, [searchSource]);

  const filteredTargetTz = useMemo(() => {
    return timeZones.filter(tz => 
      tz.label.toLowerCase().includes(searchTarget.toLowerCase()) || 
      tz.continent.toLowerCase().includes(searchTarget.toLowerCase())
    );
  }, [searchTarget]);

  const result = useMemo(() => {
    if (!sourceDate) return null;

    return convertTimeZone(sourceDate, sourceTz, targetTz);
  }, [sourceDate, sourceTz, targetTz]);

  return (
    <div className="app-container">
      <div className="app-card">
        <h1 className="app-title">Convertisseur de Fuseau Horaire</h1>
        
        <div className="form-section">
          <div className="form-group">
            <label htmlFor="datetime" className="form-label">
              Date et Heure
            </label>
            <input
              type="datetime-local"
              id="datetime"
              value={sourceDate}
              onChange={(e) => setSourceDate(e.target.value)}
              className="form-input"
            />
          </div>

          <div className="timezone-container">
            <div className="form-group">
              <label htmlFor="sourceTz" className="form-label">
                Fuseau Source
              </label>
              <div className="search-container">
                <input
                  type="text"
                  placeholder="Rechercher..."
                  value={searchSource}
                  onChange={(e) => setSearchSource(e.target.value)}
                  className="search-input"
                />
              </div>
              <select
                id="sourceTz"
                value={sourceTz}
                onChange={(e) => setSourceTz(e.target.value)}
                className="form-select"
              >
                {filteredSourceTz.map((tz) => (
                  <option key={tz.value} value={tz.value}>
                    {tz.label}
                  </option>
                ))}
              </select>
            </div>

            <div 
              className="swap-icon" 
              onClick={() => {
                const temp = sourceTz;
                setSourceTz(targetTz);
                setTargetTz(temp);
              }}
              title="Permuter les fuseaux"
            >
              ⇄
            </div>

            <div className="form-group">
              <label htmlFor="targetTz" className="form-label">
                Fuseau Cible
              </label>
              <div className="search-container">
                <input
                  type="text"
                  placeholder="Rechercher..."
                  value={searchTarget}
                  onChange={(e) => setSearchTarget(e.target.value)}
                  className="search-input"
                />
              </div>
              <select
                id="targetTz"
                value={targetTz}
                onChange={(e) => setTargetTz(e.target.value)}
                className="form-select"
              >
                {filteredTargetTz.map((tz) => (
                  <option key={tz.value} value={tz.value}>
                    {tz.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {result && (
            <div className="results-section">
              <h2 className="results-title">Résultat de Conversion</h2>
              <div className="results-grid">
                <div className="result-card">
                  <div className="result-label">Source</div>
                  <div className="result-value">{result.source.full}</div>
                  <div className="result-timezone">{sourceTz}</div>
                </div>
                <div className="result-card">
                  <div className="result-label">Cible</div>
                  <div className="result-value">{result.target.full}</div>
                  <div className="result-timezone">{targetTz}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;

import { useEffect, useState } from "react";
import { fetchAIPrediction } from "../api";

// SVG ring for probability display
function ProbRing({ value, color }) {
  const r = 22;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  return (
    <div className="ai-winner__prob-ring">
      <svg viewBox="0 0 56 56">
        <circle cx="28" cy="28" r={r} fill="none" stroke="#1e2d45" strokeWidth="5" />
        <circle
          cx="28" cy="28" r={r}
          fill="none"
          stroke={color}
          strokeWidth="5"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)" }}
        />
      </svg>
      <div className="ai-winner__prob-label" style={{ color }}>{value}%</div>
    </div>
  );
}

export default function AIPrediction({ match, show }) {
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (show) {
      const matchId = match._id || match.id;
      setLoading(true);
      fetchAIPrediction(matchId).then((res) => {
        if (res.success) setPrediction(res.prediction);
        else setPrediction(match.ai ? { ...match.ai, predictedWinner: match.ai.predictedWinner } : null);
        setLoading(false);
      });
    }
  }, [match._id, match.id, show]);

  if (!show) return null;

  const winnerColor =
    prediction?.predictedWinner === match.team1.name
      ? match.team1.color
      : match.team2.color;

  return (
    <div className="ai-card" id={`ai-prediction-${match.id}`}>
      <div className="ai-card__header">
        <div className="ai-card__icon">🤖</div>
        <div>
          <div className="ai-card__title">AI Prediction</div>
          <div className="ai-card__subtitle">Powered by match analytics</div>
        </div>
      </div>

      {loading && (
        <>
          <div className="skeleton" style={{ height: 68, marginBottom: 14 }} />
          <div className="skeleton" style={{ height: 90 }} />
        </>
      )}

      {!loading && prediction && (
        <>
          <div className="ai-winner">
            <div>
              <div className="ai-winner__label">Predicted Winner</div>
              <div className="ai-winner__team" style={{ color: winnerColor }}>
                {prediction.predictedWinner}
              </div>
            </div>
            <ProbRing value={prediction.probability} color={winnerColor} />
          </div>

          <div className="ai-reasoning">
            <div className="ai-reasoning__title">Key Reasoning</div>
            <ul className="ai-reasoning__list">
              {prediction.reasoning.map((r, i) => (
                <li key={i} className="ai-reasoning__item">
                  <span className="ai-reasoning__bullet">{i + 1}</span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </>
      )}

      {!loading && !prediction && (
        <div style={{ color: "var(--c-text-muted)", fontSize: 13, textAlign: "center", padding: "20px 0" }}>
          AI prediction unavailable for this match
        </div>
      )}
    </div>
  );
}

import { useEffect, useState } from "react";
import { fetchVoteStats } from "../api";

function formatCount(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n;
}

export default function ResultsChart({ match, initialStats }) {
  const [stats, setStats] = useState(initialStats || null);
  const [animated, setAnimated] = useState(false);

  // Fetch fresh stats on mount or when match changes
  useEffect(() => {
    const matchId = match._id || match.id;
    fetchVoteStats(matchId).then((r) => r?.stats && setStats(r.stats));
  }, [match._id, match.id]);

  // Trigger animation after mount
  useEffect(() => {
    if (stats) setTimeout(() => setAnimated(true), 50);
  }, [stats]);

  if (!stats) {
    return (
      <div className="results-card">
        <div className="skeleton" style={{ height: 16, width: "40%", marginBottom: 18 }} />
        <div className="skeleton" style={{ height: 52, marginBottom: 12 }} />
        <div className="skeleton" style={{ height: 52 }} />
      </div>
    );
  }

  const teams = [match.team1, match.team2];
  const total = stats.total || 0;

  return (
    <div className="results-card" id={`results-chart-${match.id}`}>
      <div className="results-card__title">Community Votes</div>

      {teams.map((team) => {
        const teamStats = stats[team.name] || { count: 0, percentage: "0.0" };
        const pct = parseFloat(teamStats.percentage);

        return (
          <div key={team.name} className="vote-bar-item">
            <div className="vote-bar-header">
              <div className="vote-bar-team">
                <span
                  className="vote-bar-team__dot"
                  style={{ background: team.color }}
                />
                {team.logo} {team.name}
              </div>
              <div className="vote-bar-stats">
                <div className="vote-bar-stats__pct" style={{ color: team.color }}>
                  {teamStats.percentage}%
                </div>
                <div className="vote-bar-stats__count">
                  {formatCount(teamStats.count)} votes
                </div>
              </div>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: animated ? `${pct}%` : "0%",
                  background: `linear-gradient(90deg, ${team.color}99, ${team.color})`,
                }}
              />
            </div>
          </div>
        );
      })}

      <div className="results-total">
        Total votes: <strong>{formatCount(total)}</strong>
      </div>
    </div>
  );
}

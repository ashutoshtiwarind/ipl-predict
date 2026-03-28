function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-IN", {
    weekday: "short", day: "numeric", month: "short",
  });
}
function formatTime(iso) {
  const d = new Date(iso);
  return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}
function getStatus(match) {
  const now = Date.now();
  const matchTime = new Date(match.matchDate).getTime();
  if (matchTime - now < 3 * 60 * 60 * 1000 && matchTime > now) return "live";
  return match.status || "upcoming";
}

export default function MatchCard({ match }) {
  const status = getStatus(match);

  return (
    <div className="match-card" id={`match-card-${match._id || match.id}`}>
      <div className="match-card__header">
        <div className="match-card__meta">
          <strong>Match #{match.matchNumber}</strong>
          {formatDate(match.matchDate)} · {formatTime(match.matchDate)}
        </div>
        {status === "live" ? (
          <span className="badge badge-live">
            <span className="badge-dot" /> Live
          </span>
        ) : (
          <span className="badge badge-upcoming">Upcoming</span>
        )}
      </div>

      <div className="match-card__teams">
        <div className="team-display">
          <div
            className="team-display__logo"
            style={{ borderColor: match.team1.color + "60", boxShadow: `0 0 16px ${match.team1.color}30` }}
          >
            {match.team1.logo}
          </div>
          <div className="team-display__name" style={{ color: match.team1.color }}>
            {match.team1.name}
          </div>
          <div className="team-display__full">{match.team1.fullName}</div>
        </div>

        <div className="vs-badge">VS</div>

        <div className="team-display">
          <div
            className="team-display__logo"
            style={{ borderColor: match.team2.color + "60", boxShadow: `0 0 16px ${match.team2.color}30` }}
          >
            {match.team2.logo}
          </div>
          <div className="team-display__name" style={{ color: match.team2.color }}>
            {match.team2.name}
          </div>
          <div className="team-display__full">{match.team2.fullName}</div>
        </div>
      </div>

      <div className="match-card__venue">
        📍 <span>{match.venue}</span>, {match.city}
      </div>
    </div>
  );
}

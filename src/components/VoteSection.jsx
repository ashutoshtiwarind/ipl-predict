import { useState, useEffect } from "react";
import { submitVote, fetchVoteStats } from "../api";

export default function VoteSection({ match, onVoted, onVoteClick }) {
  const matchId = match._id || match.id;
  const storageKey = `ipl_vote_${matchId}`;
  const [voted, setVoted] = useState(() => localStorage.getItem(storageKey));
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState(null);

  // Load existing stats on mount
  useEffect(() => {
    if (voted) {
      fetchVoteStats(matchId).then((r) => r?.stats && setStats(r.stats));
    }
  }, [matchId, voted]);

  async function handleVote(team) {
    if (voted || loading) return;

    // Trigger auth check if provided
    if (onVoteClick && !onVoteClick()) {
       return; // Auth was triggered, don't proceed with vote
    }

    setLoading(true);
    const result = await submitVote(matchId, team);
    setLoading(false);
    
    if (result?.stats) setStats(result.stats);
    localStorage.setItem(storageKey, team);
    setVoted(team);
    onVoted?.(team, result?.stats);
  }

  const teams = [match.team1, match.team2];

  return (
    <div className="vote-section" id={`vote-section-${matchId}`}>
      {!voted ? (
        <>
          <div className="vote-section__label">🗳️ Who will win?</div>
          <div className="vote-buttons">
            {teams.map((team) => (
              <button
                key={team.name}
                id={`vote-btn-${matchId}-${team.name}`}
                className={`vote-btn ${loading ? "loading" : ""}`}
                onClick={() => handleVote(team.name)}
                disabled={loading}
                style={{ "--team-color": team.color }}
              >
                <span className="vote-btn__emoji">{team.logo}</span>
                <span style={{ color: team.color }}>{team.name}</span>
                <span className="vote-btn__sub">{team.fullName}</span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="vote-confirm" id={`vote-confirm-${matchId}`}>
          <div className="vote-confirm__icon">🔒</div>
          <div className="vote-confirm__text">
            Your vote is locked: You selected{" "}
            <span style={{ color: teams.find((t) => t.name === voted)?.color }}>
              {voted}
            </span>
          </div>
          <div className="vote-confirm__sub">
            You&apos;ve already voted — see the results below
          </div>
        </div>
      )}
    </div>
  );
}

import { useState, useEffect } from "react";
import { fetchLeaderboard } from "../api";

export default function Leaderboard() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard().then((res) => {
      if (res.success) {
        setData(res.leaderboard);
      }
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="leaderboard-container">
        <h2 className="section-title">🏆 Predictor Leaderboard</h2>
        {[1, 2, 3].map((i) => (
          <div key={i} className="skeleton" style={{ height: 60, marginBottom: 12, borderRadius: 12 }} />
        ))}
      </div>
    );
  }

  return (
    <div className="leaderboard-container card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h2 style={{ margin: 0, fontSize: 20 }}>🏆 Leaderboard</h2>
        <span className="badge badge-live">Live Rankings</span>
      </div>

      {data.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--c-text-muted)' }}>
           No rankings yet. Start voting to climb the charts! 🏏
        </div>
      ) : (
        <div className="leaderboard-list">
          <div className="leaderboard-header">
            <span>Rank</span>
            <span>Player</span>
            <span style={{ textAlign: 'right' }}>Points</span>
          </div>
          {data.map((user) => (
            <div key={user.rank} className={`leaderboard-item ${user.rank <= 3 ? `top-${user.rank}` : ''}`}>
              <div className="leaderboard-rank">
                {user.rank === 1 ? '🥇' : user.rank === 2 ? '🥈' : user.rank === 3 ? '🥉' : user.rank}
              </div>
              <div className="leaderboard-user">
                <span className="user-name">{user.name}</span>
                <span className="user-accuracy">{user.accuracy}% Accuracy</span>
              </div>
              <div className="leaderboard-points">
                {user.points} <small>pts</small>
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: 24, padding: 16, background: 'rgba(255,255,255,0.03)', borderRadius: 12, fontSize: 13, border: '1px solid var(--c-border)' }}>
        <p style={{ margin: 0, color: 'var(--c-text-muted)' }}>
          📍 <strong>How it works:</strong> Earn 10 points for every correct prediction. Points are awarded once the match is officially completed!
        </p>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .leaderboard-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .leaderboard-header {
          display: grid;
          grid-template-columns: 60px 1fr 80px;
          padding: 8px 16px;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: var(--c-text-muted);
          font-weight: 600;
        }
        .leaderboard-item {
          display: grid;
          grid-template-columns: 60px 1fr 80px;
          align-items: center;
          padding: 14px 16px;
          background: rgba(255, 255, 255, 0.02);
          border-radius: 12px;
          border: 1px solid var(--c-border);
          transition: transform 0.2s ease;
        }
        .leaderboard-item:hover {
          background: rgba(255, 255, 255, 0.04);
          transform: translateX(4px);
        }
        .top-1 { border-color: #ffd70033; background: linear-gradient(90deg, #ffd7000a, transparent); }
        .top-2 { border-color: #c0c0c033; background: linear-gradient(90deg, #c0c0c00a, transparent); }
        .top-3 { border-color: #cd7f3233; background: linear-gradient(90deg, #cd7f320a, transparent); }
        
        .leaderboard-rank {
          font-weight: 800;
          font-size: 16px;
        }
        .leaderboard-user {
          display: flex;
          flex-direction: column;
        }
        .user-name {
          font-weight: 600;
          font-size: 15px;
        }
        .user-accuracy {
          font-size: 11px;
          color: var(--c-text-muted);
        }
        .leaderboard-points {
          text-align: right;
          font-weight: 800;
          font-size: 18px;
          color: var(--c-primary);
        }
        .leaderboard-points small {
          font-size: 10px;
          text-transform: uppercase;
          opacity: 0.6;
        }
      `}} />
    </div>
  );
}

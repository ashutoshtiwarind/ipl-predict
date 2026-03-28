import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import MatchCard from "./components/MatchCard";
import VoteSection from "./components/VoteSection";
import ResultsChart from "./components/ResultsChart";
import AIPrediction from "./components/AIPrediction";
import Leaderboard from "./components/Leaderboard";
import Login from "./components/Auth/Login";
import Signup from "./components/Auth/Signup";
import { fetchMatches, logout } from "./api";
import "./index.css";

// Mock fallback data (shown when API is offline)
const MOCK_MATCHES = [
  {
    _id: "match_001",
    id: "match_001",
    matchNumber: 1,
    team1: { name: "CSK", fullName: "Chennai Super Kings", color: "#FDB913", logo: "🦁" },
    team2: { name: "RCB", fullName: "Royal Challengers Bangalore", color: "#E02020", logo: "🔴" },
    venue: "MA Chidambaram Stadium",
    city: "Chennai",
    matchDate: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    status: "upcoming",
    ai: {
      predictedWinner: "CSK",
      probability: 68,
      reasoning: [
        "CSK has won 8/10 home matches at Chepauk this season",
        "MS Dhoni's finishing ability gives CSK a late-innings edge",
        "RCB's top order has struggled vs spin — CSK's spin attack is lethal here",
        "Head-to-head: CSK leads 18–12 all-time vs RCB",
      ],
    },
    votes: { CSK: 104200, RCB: 61400 },
  },
  {
    _id: "match_002",
    id: "match_002",
    matchNumber: 2,
    team1: { name: "MI", fullName: "Mumbai Indians", color: "#005DA0", logo: "🔵" },
    team2: { name: "DC", fullName: "Delhi Capitals", color: "#17449B", logo: "🔷" },
    venue: "Arun Jaitley Stadium",
    city: "Delhi",
    matchDate: new Date(Date.now() + 26 * 60 * 60 * 1000).toISOString(),
    status: "upcoming",
    ai: {
      predictedWinner: "MI",
      probability: 61,
      reasoning: [
        "Mumbai Indians have the strongest batting lineup this season",
        "Rohit Sharma averaging 52+ in away matches",
        "MI's bowling attack has taken most wickets in powerplay",
        "DC missing key player due to injury",
      ],
    },
    votes: { MI: 89500, DC: 55200 },
  },
  {
    _id: "match_003",
    id: "match_003",
    matchNumber: 3,
    team1: { name: "KKR", fullName: "Kolkata Knight Riders", color: "#3A225D", logo: "♟️" },
    team2: { name: "SRH", fullName: "Sunrisers Hyderabad", color: "#FC4E10", logo: "🌅" },
    venue: "Eden Gardens",
    city: "Kolkata",
    matchDate: new Date(Date.now() + 50 * 60 * 60 * 1000).toISOString(),
    status: "upcoming",
    ai: {
      predictedWinner: "SRH",
      probability: 54,
      reasoning: [
        "SRH has the best run rate in the tournament",
        "KKR's middle order has been inconsistent",
        "Hyderabad's pace battery effective on this pitch",
        "SRH won last 3 encounters against KKR",
      ],
    },
    votes: { KKR: 72100, SRH: 78300 },
  },
];

export default function App() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeMatchIdx, setActiveMatchIdx] = useState(0);
  const [votedMatches, setVotedMatches] = useState({});
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("ipl_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [isLoginView, setIsLoginView] = useState(true);
  const [isAuthForced, setIsAuthForced] = useState(false);
  const [activeTab, setActiveTab] = useState("matches"); // matches | leaderboard

  useEffect(() => {
    fetchMatches().then((res) => {
      const data = res?.matches?.length ? res.matches : MOCK_MATCHES;
      setMatches(data);
      setLoading(false);

      // Restore voted state
      const voted = {};
      data.forEach((m) => {
        const matchId = m._id || m.id;
        const v = localStorage.getItem(`ipl_vote_${matchId}`);
        if (v) voted[matchId] = true;
      });
      setVotedMatches(voted);
    });
  }, []);

  const activeMatch = matches[activeMatchIdx];
  const activeMatchId = activeMatch?._id || activeMatch?.id;
  const hasVoted = activeMatchId ? !!votedMatches[activeMatchId] : false;

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    setIsAuthForced(false);
  };

  const handleLogout = () => {
    logout();
    setUser(null);
  };

  function handleVoted(team, stats) {
    setVotedMatches((prev) => ({ ...prev, [activeMatchId]: true }));
  }

  function handleVoteClick() {
    if (!user) {
      setIsAuthForced(true);
      return false; // prevent vote
    }
    return true; // allow vote
  }

  return (
    <>
      <Navbar user={user} onLogout={handleLogout} onLoginClick={() => setIsAuthForced(true)} />

      <div className="container">
        {/* Main Navigation Tabs */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 28 }}>
           <button 
             onClick={() => setActiveTab("matches")}
             style={{ 
               flex: 1, padding: '14px', borderRadius: 16, border: '1px solid var(--c-border)',
               background: activeTab === 'matches' ? 'var(--c-primary)' : 'var(--c-surface)',
               color: activeTab === 'matches' ? '#000' : 'var(--c-text)',
               fontWeight: 800, fontSize: 13, cursor: 'pointer', transition: 'all 0.2s ease',
               boxShadow: activeTab === 'matches' ? '0 8px 16px var(--c-primary-soft)' : 'none'
             }}
           >
             🔥 Current Matches
           </button>
           <button 
             onClick={() => setActiveTab("leaderboard")}
             style={{ 
                flex: 1, padding: '14px', borderRadius: 16, border: '1px solid var(--c-border)',
                background: activeTab === 'leaderboard' ? 'var(--c-primary)' : 'var(--c-surface)',
                color: activeTab === 'leaderboard' ? '#000' : 'var(--c-text)',
                fontWeight: 800, fontSize: 13, cursor: 'pointer', transition: 'all 0.2s ease',
                boxShadow: activeTab === 'leaderboard' ? '0 8px 16px var(--c-primary-soft)' : 'none'
             }}
           >
             🏆 Leaderboard
           </button>
        </div>

        {activeTab === 'matches' ? (
          <>
            {/* Match Selector Tabs */}
            {!loading && matches.length > 0 && (
          <div className="match-tabs" role="tablist">
            {matches.map((m, i) => (
              <button
                key={m._id || m.id}
                id={`tab-match-${m._id || m.id}`}
                role="tab"
                aria-selected={i === activeMatchIdx}
                className={`match-tab ${i === activeMatchIdx ? "active" : ""}`}
                onClick={() => setActiveMatchIdx(i)}
              >
                {m.team1.name} vs {m.team2.name}
              </button>
            ))}
          </div>
        )}

        {/* Auth Section — Only show if user is NOT logged in and auth is FORCED */}
        {!loading && !user && isAuthForced && (
           <div style={{ padding: "10px 0 40px" }}>
            <div style={{ textAlign: 'right', marginBottom: 10 }}>
              <button onClick={() => setIsAuthForced(false)} className="btn-link" style={{ fontSize: 13 }}>✕ Cancel & Continue Browsing</button>
            </div>
            {isLoginView ? (
              <Login
                onAuthSuccess={handleAuthSuccess}
                onToggleAuth={() => setIsLoginView(false)}
              />
            ) : (
              <Signup
                onAuthSuccess={handleAuthSuccess}
                onToggleAuth={() => setIsLoginView(true)}
              />
            )}
          </div>
        )}

        {/* Loading Skeletons */}
        {loading && (
          <div style={{ marginTop: 16 }}>
            <div className="skeleton" style={{ height: 160, borderRadius: 22, marginBottom: 16 }} />
            <div className="skeleton" style={{ height: 110, borderRadius: 14, marginBottom: 16 }} />
          </div>
        )}

        {/* Main Content — Now visible to everyone */}
        {!loading && activeMatch && (
          <div key={activeMatchId} className="desktop-grid">
            <div className="desktop-col-left">
              {/* Match Card */}
              <MatchCard match={activeMatch} />

              {/* Vote Section */}
              <VoteSection
                match={activeMatch}
                onVoted={handleVoted}
                onVoteClick={handleVoteClick}
                isLoggedIn={!!user}
              />
            </div>

            <div className="desktop-col-right">
              {/* Results — shown after voting OR always on desktop */}
              {hasVoted && (
                <ResultsChart
                  match={activeMatch}
                  initialStats={null}
                />
              )}

              {/* AI Prediction — shown after voting */}
              <AIPrediction
                match={activeMatch}
                show={hasVoted}
              />

              {!hasVoted && (
                <div
                  style={{
                    textAlign: "center",
                    padding: "28px 20px",
                    color: "var(--c-text-muted)",
                    fontSize: 13,
                    background: "var(--c-surface)",
                    borderRadius: "var(--radius-lg)",
                    border: "1px dashed var(--c-border)",
                  }}
                >
                  🗳️ Vote first to see the community results &amp; AI prediction
                </div>
              )}
            </div>
          </div>
        )}
      </>
    ) : (
      <Leaderboard />
    )}
  </div>

      <footer className="footer">
        <div className="footer-legal" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 32, marginBottom: 40, textAlign: 'left', padding: '0 20px' }}>
          <div>
            <h4 style={{ color: 'var(--c-text)', fontSize: 16, marginBottom: 12 }}>⚖️ Legal & Disclaimer</h4>
            <p style={{ color: 'var(--c-text-muted)', fontSize: 13, lineHeight: '1.6' }}>
              <strong>IPL Predict 2026</strong> is a fan-driven opinion poll and predictor application. It is provided for entertainment purposes only.
            </p>
          </div>
          <div>
            <h4 style={{ color: 'var(--c-text)', fontSize: 16, marginBottom: 12 }}>🚫 No Real Money</h4>
            <p style={{ color: 'var(--c-text-muted)', fontSize: 13, lineHeight: '1.6' }}>
              This platform does not involve real money, betting, or gambling. No prizes or monetary gains are offered for correct predictions.
            </p>
          </div>
          <div>
            <h4 style={{ color: 'var(--c-text)', fontSize: 16, marginBottom: 12 }}>🏏 Fair Play</h4>
            <p style={{ color: 'var(--c-text-muted)', fontSize: 13, lineHeight: '1.6' }}>
              We are not affiliated with the BCCI, IPL, or any of its teams. All trademarks and logos are the property of their respective owners.
            </p>
          </div>
        </div>
        <p>IPL Predict 2026 · Free fan opinion poll · No money involved</p>
      </footer>
    </>
  );
}

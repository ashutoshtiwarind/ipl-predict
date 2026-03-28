import { useState } from "react";
import { login } from "../../api";

export default function Login({ onAuthSuccess, onToggleAuth }) {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await login(formData);
    setLoading(false);
    if (res.success) {
      onAuthSuccess(res);
    } else {
      setError(res.message || "Invalid login credentials");
    }
  };

  return (
    <div className="auth-card animate-fade-up">
      <div className="auth-card__header">
        <h2 className="auth-card__title">Welcome Back</h2>
        <p className="auth-card__subtitle">Sign in to cast your vote</p>
      </div>

      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="name@example.com"
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            placeholder="••••••••"
            required
            className="form-input"
          />
        </div>

        {error && <div className="auth-error">{error}</div>}

        <button type="submit" className="btn-auth" disabled={loading}>
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <div className="auth-footer">
        Don&apos;t have an account?{" "}
        <button onClick={onToggleAuth} className="btn-link">
          Create Account
        </button>
      </div>
    </div>
  );
}

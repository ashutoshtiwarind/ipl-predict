import { useState } from "react";
import { signup } from "../../api";

export default function Signup({ onAuthSuccess, onToggleAuth }) {
  const [formData, setFormData] = useState({
    firstName: "",
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await signup(formData);
    setLoading(false);
    if (res.success) {
      onAuthSuccess(res);
    } else {
      setError(res.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="auth-card animate-fade-up">
      <div className="auth-card__header">
        <h2 className="auth-card__title">Create Account</h2>
        <p className="auth-card__subtitle">Join the prediction league</p>
      </div>

      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="firstName">First Name</label>
            <input
              type="text"
              id="firstName"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              placeholder="Virat"
              required
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Kohli"
              required
              className="form-input"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="king@ipl.com"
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
            placeholder="Min. 6 characters"
            required
            minLength={6}
            className="form-input"
          />
        </div>

        {error && <div className="auth-error">{error}</div>}

        <button type="submit" className="btn-auth" disabled={loading}>
          {loading ? "Creating account..." : "Sign Up"}
        </button>
      </form>

      <div className="auth-footer">
        Already have an account?{" "}
        <button onClick={onToggleAuth} className="btn-link">
          Sign In
        </button>
      </div>
    </div>
  );
}

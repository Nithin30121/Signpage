import { useEffect, useMemo, useRef, useState } from "react";

function wandSpellAnimation() {
  const spell = document.createElement('div');
  spell.className = 'wand-spell';
  document.body.appendChild(spell);
  setTimeout(() => {
    spell.remove();
  }, 1200);
}

export default function SignIn({ onAuthSuccess }) {
  // ✅ co-located form state (only SignIn uses these)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ rerender counter
  const renders = useRef(0);
  renders.current += 1;

  // ✅ derived state
  const emailValid = useMemo(() => /\S+@\S+\.\S+/.test(email), [email]);
  const passwordValid = useMemo(() => password.length >= 6, [password]);
  const canSubmit = emailValid && passwordValid && !loading;

  // clear error when user edits
  useEffect(() => {
    if (error) setError("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [email, password]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    wandSpellAnimation();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));

    // demo failure
    if (password === "123456") {
      setLoading(false);
      setError("Password too common. Try another.");
      return;
    }

    setLoading(false);
    onAuthSuccess({ email });
  };

  return (
    <div className="formBox signup-card">
      <div className="topRow">
        <h2>Sign In</h2>
        <span className="rerender">Re-renders: {renders.current}</span>
      </div>

      <form onSubmit={handleSubmit} className="form">
        <label>
          Email
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
          {email.length > 0 && !emailValid && (
            <small className="warn">Enter a valid email.</small>
          )}
        </label>

        <label>
          Password
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="min 6 chars"
          />
          {password.length > 0 && !passwordValid && (
            <small className="warn">Min 6 characters.</small>
          )}
        </label>

        {error && <div className="error">❌ {error}</div>}

        <button className="btn" disabled={!canSubmit}>
          {loading ? "Signing in..." : "Sign In"}
        </button>

        <p className="hint">
          Try password <b>123456</b> to see error.
        </p>
      </form>
    </div>
  );
}

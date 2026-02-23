import { useEffect, useMemo, useRef, useState } from "react";

function wandSpellAnimation() {
  const spell = document.createElement('div');
  spell.className = 'wand-spell';
  document.body.appendChild(spell);
  setTimeout(() => {
    spell.remove();
  }, 1200);
}

export default function SignUp({ onAuthSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const renders = useRef(0);
  renders.current += 1;

  // ✅ derived state
  const nameOk = useMemo(() => name.trim().length >= 2, [name]);
  const emailOk = useMemo(() => /\S+@\S+\.\S+/.test(email), [email]);
  const pwOk = useMemo(() => pw.length >= 8, [pw]);
  const match = useMemo(() => pw === confirm, [pw, confirm]);

  const canSubmit = nameOk && emailOk && pwOk && match && !loading;

  useEffect(() => {
    if (error) setError("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name, email, pw, confirm]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    wandSpellAnimation();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));

    // demo "already exists"
    if (email.toLowerCase().includes("taken")) {
      setLoading(false);
      setError("This email is already registered.");
      return;
    }

    setLoading(false);
    onAuthSuccess({ email, name });
  };

  return (
    <div className="formBox signup-card">
      <div className="topRow">
        <h2>Sign Up</h2>
        <span className="rerender">Re-renders: {renders.current}</span>
      </div>

      <form onSubmit={handleSubmit} className="form">
        <label>
          Full Name
          <input value={name} onChange={(e) => setName(e.target.value)} />
          {name.length > 0 && !nameOk && (
            <small className="warn">Min 2 characters.</small>
          )}
        </label>

        <label>
          Email
          <input value={email} onChange={(e) => setEmail(e.target.value)} />
          {email.length > 0 && !emailOk && (
            <small className="warn">Enter a valid email.</small>
          )}
        </label>

        <label>
          Password
          <input
            type="password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            placeholder="min 8 chars"
          />
          {pw.length > 0 && !pwOk && (
            <small className="warn">Min 8 characters.</small>
          )}
        </label>

        <label>
          Confirm Password
          <input
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />
          {confirm.length > 0 && !match && (
            <small className="warn">Passwords do not match.</small>
          )}
        </label>

        {error && <div className="error">❌ {error}</div>}

        <button className="btn" disabled={!canSubmit}>
          {loading ? "Creating..." : "Create Account"}
        </button>

        <p className="hint">
          Try email <b>taken@example.com</b> to see error.
        </p>
      </form>
    </div>
  );
}

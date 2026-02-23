import { useNavigate } from "react-router-dom";

export default function SignUpPage() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="signup-card">
        <h1 className="title">Sign Up Page</h1>
        <p style={{ opacity: 0.8, marginTop: 12 }}>
          This is a test page to check routing.
        </p>

        <button className="btn" onClick={() => navigate("/")}>
          ← Back to Auth
        </button>
      </div>
    </div>
  );
}
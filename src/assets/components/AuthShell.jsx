import SignIn from "./SignIn.jsx";
import SignUp from "./SignUp.jsx";

import { useState } from "react";

export default function AuthShell({ onAuthSuccess }) {
  // ✅ co-located UI state (only needed here)
  const [mode, setMode] = useState("signin"); // signin | signup

  const handleTabClick = (tab) => {
    setMode(tab);
  };

  return (
    <div>
      <div className="tabs">
        <button
          className={`tabBtn ${mode === "signin" ? "active" : ""}`}
          onClick={() => handleTabClick("signin")}
        >
          Sign In
        </button>
        <button
          className={`tabBtn ${mode === "signup" ? "active" : ""}`}
          onClick={() => handleTabClick("signup")}
        >
          Sign Up
        </button>
      </div>

      {mode === "signin" ? (
        <SignIn onAuthSuccess={onAuthSuccess} />
      ) : (
        <SignUp onAuthSuccess={onAuthSuccess} />
      )}
    </div>
  );
}

import { useState } from "react";
import AuthShell from "./assets/components/AuthShell.jsx";
import "./App.css";
import harryreact from "./assets/harryreact.mp4";


export default function App() {
  // Auth state for showing sign in/up or authed card
  const [auth, setAuth] = useState({
    isAuthenticated: false,
    user: null,
  });

  const handleAuthSuccess = (user) => {
    setAuth({ isAuthenticated: true, user });
  };

  const handleLogout = () => {
    setAuth({ isAuthenticated: false, user: null });
  };

  return (
    <div className="page">
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="bg-video"
        src={harryreact}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          objectFit: "cover",
          zIndex: -1,
          pointerEvents: "none"
        }}
      />
      <div className="card">
        <h1 className="title">Welcome to Hogwarts</h1>
        {auth.isAuthenticated ? (
          <div className="authedBox">
            <p>
              ✅ Logged in as <b>{auth.user?.email}</b>
            </p>
            <button className="btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        ) : (
          <AuthShell onAuthSuccess={handleAuthSuccess} />
        )}
      </div>
    </div>
  );
}
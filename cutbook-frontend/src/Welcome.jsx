import "./Welcome.css";
import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <main className="welcome-page">
      <div className="welcome-content">
        <p className="eyebrow">PREMIUM GROOMING EXPERIENCE</p>

        <h1 className="welcome-logo">
          CUT<span>BOOK.</span>
        </h1>

        <h2>WELCOME TO CUTBOOK</h2>

        <p>Choose how you want to continue.</p>

        <div className="welcome-options">
          <button
            className="welcome-option"
            onClick={() => navigate("/admin")}
          >
            <span className="welcome-icon">♛</span>
            <strong>ADMIN</strong>
            <span>Manage appointments and customers</span>
            <span className="welcome-arrow">CONTINUE →</span>
          </button>

          <button
            className="welcome-option"
            onClick={() => navigate("/client")}
          >
            <span className="welcome-icon">♙</span>
            <strong>CLIENT</strong>
            <span>Book services and manage your account</span>
            <span className="welcome-arrow">CONTINUE →</span>
          </button>
        </div>

        <p className="welcome-footer">
          © 2026 CutBook. All rights reserved.
        </p>
      </div>
    </main>
  );
}


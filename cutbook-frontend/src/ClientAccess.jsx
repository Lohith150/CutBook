import { useNavigate } from "react-router-dom";
import "./ClientAccess.css";

export default function ClientAccess() {
  const navigate = useNavigate();

  return (
    <main className="client-page">
      <div className="client-card">
        <h1>CUT<span>BOOK.</span></h1>
        <p className="client-eyebrow">CLIENT PORTAL</p>
        <h2>WELCOME BACK</h2>
        <p>Sign in or create your personal account.</p>

        <button onClick={() => navigate("/client/login")}>
          CLIENT LOGIN →
        </button>

        <button onClick={() => navigate("/register")}>
          CREATE ACCOUNT →
        </button>

        <a href="/">← Back to Welcome</a>
      </div>
    </main>
  );
}

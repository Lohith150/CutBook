import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function ClientLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleLogin(event) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        "https://cutbook-backend.onrender.com/api/customers/login",
        {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password })
        }
      );

      const responseText = await response.text();
      let result;

      try {
        result = JSON.parse(responseText);
      } catch {
        result = responseText;
      }

      if (!response.ok) {
        throw new Error(
          typeof result === "string" ? result : "Invalid email or password."
        );
      }

      navigate("/customer-dashboard", {
        replace: true,
        state: { customer: result }
      });

    } catch (error) {
      setMessage(error.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={pageStyle}>
      <form onSubmit={handleLogin} style={formStyle}>
        <h1 style={{ color: "#c5a15a", textAlign: "center" }}>CUTBOOK.</h1>
        <h2 style={{ textAlign: "center" }}>CLIENT LOGIN</h2>

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          style={inputStyle}
        />

        <button type="submit" disabled={loading} style={buttonStyle}>
          {loading ? "SIGNING IN..." : "LOGIN"}
        </button>

        {message && <p style={{ color: "#c5a15a" }}>{message}</p>}

        <p style={{ textAlign: "center" }}>
          New customer? <Link to="/register" style={linkStyle}>Create account</Link>
        </p>

        <p style={{ textAlign: "center" }}>
          <Link to="/client" style={linkStyle}>Back</Link>
        </p>
      </form>
    </div>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background: "#080808",
  color: "white",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: 20
};

const formStyle = {
  width: "100%",
  maxWidth: 400,
  padding: 35,
  background: "#171717",
  border: "1px solid #c5a15a",
  borderRadius: 8,
  boxSizing: "border-box"
};

const inputStyle = {
  display: "block",
  width: "100%",
  boxSizing: "border-box",
  padding: 13,
  margin: "15px 0",
  background: "#252525",
  color: "white",
  border: "1px solid #555"
};

const buttonStyle = {
  width: "100%",
  padding: 14,
  marginTop: 10,
  background: "#c5a15a",
  border: "none",
  fontWeight: "bold",
  cursor: "pointer"
};

const linkStyle = {
  color: "#c5a15a",
  textDecoration: "none"
};


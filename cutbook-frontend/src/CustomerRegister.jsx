import { useState } from "react";

export default function CustomerRegister() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function register(event) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("https://cutbook-backend.onrender.com/api/customers/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const result = await response.text();

      if (!response.ok) {
        throw new Error(result || "Registration failed.");
      }

      setMessage("Account created successfully!");
      setForm({ fullName: "", email: "", phone: "", password: "" });
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={pageStyle}>
      <form onSubmit={register} style={formStyle}>
        <h1 style={{ color: "#c5a15a", textAlign: "center" }}>CUTBOOK.</h1>
        <h2 style={{ textAlign: "center" }}>CREATE ACCOUNT</h2>

        <input name="fullName" placeholder="Full name" value={form.fullName}
          onChange={updateField} required style={inputStyle} />

        <input name="email" type="email" placeholder="Email address"
          value={form.email} onChange={updateField} required style={inputStyle} />

        <input name="phone" type="tel" placeholder="Phone number"
          value={form.phone} onChange={updateField} required style={inputStyle} />

        <input name="password" type="password" placeholder="Password"
          value={form.password} onChange={updateField} required
          minLength={8} style={inputStyle} />

        <button type="submit" disabled={loading} style={buttonStyle}>
          {loading ? "CREATING ACCOUNT..." : "REGISTER"}
        </button>

        {message && <p>{message}</p>}

        <p style={{ textAlign: "center" }}>
          <a href="/" style={{ color: "#c5a15a" }}>Back to website</a>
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


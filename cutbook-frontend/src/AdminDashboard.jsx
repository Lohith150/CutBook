import { useState } from "react";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authHeader, setAuthHeader] = useState("");
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  async function login(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const header = "Basic " + btoa(username + ":" + password);

    try {
      const response = await fetch("https://cutbook-backend.onrender.com/api/appointments", {
        headers: { Authorization: header }
      });

      if (response.status === 401 || response.status === 403) {
        throw new Error("Invalid admin username or password.");
      }

      if (!response.ok) {
        throw new Error("Could not connect to the backend.");
      }

      const data = await response.json();
      setAppointments(data);
      setAuthHeader(header);
      setPassword("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function loadAppointments() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("https://cutbook-backend.onrender.com/api/appointments", {
        headers: { Authorization: authHeader }
      });

      if (!response.ok) {
        throw new Error("Unable to load appointments.");
      }

      setAppointments(await response.json());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function cancelAppointment(id) {
    if (!window.confirm("Are you sure you want to cancel this appointment?")) return;

    setDeletingId(id);
    setError("");

    try {
      const response = await fetch(
        `https://cutbook-backend.onrender.com/api/appointments/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: authHeader }
        }
      );

      if (!response.ok) {
        throw new Error("Could not cancel appointment.");
      }

      setAppointments(previous => previous.filter(a => a.id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
  }

  function logout() {
    setAuthHeader("");
    setUsername("");
    setPassword("");
    setAppointments([]);
    setError("");
  }

  if (!authHeader) {
    return (
      <div style={{
        minHeight: "100vh",
        background: "#080808",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        color: "#fff",
        fontFamily: "Arial, sans-serif"
      }}>
        <form onSubmit={login} style={{
          width: "100%",
          maxWidth: "400px",
          padding: "40px",
          background: "#151515",
          border: "1px solid #b99545",
          borderRadius: "8px",
          boxSizing: "border-box"
        }}>
          <h1 style={{ color: "#d4af65", textAlign: "center" }}>CUTBOOK.</h1>
          <h2 style={{ textAlign: "center" }}>ADMIN LOGIN</h2>

          <label>Username</label>
          <input
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
            autoComplete="username"
            style={{
              display: "block",
              width: "100%",
              padding: "13px",
              margin: "10px 0 20px",
              boxSizing: "border-box"
            }}
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            autoComplete="current-password"
            style={{
              display: "block",
              width: "100%",
              padding: "13px",
              margin: "10px 0 20px",
              boxSizing: "border-box"
            }}
          />

          {error && <p style={{ color: "#ff7777" }}>{error}</p>}

          <button type="submit" disabled={loading} style={{
            width: "100%",
            padding: "14px",
            background: "#c5a15a",
            color: "#111",
            border: "none",
            fontWeight: "bold",
            cursor: "pointer"
          }}>
            {loading ? "VERIFYING..." : "LOGIN"}
          </button>

          <p style={{ textAlign: "center", marginTop: "25px" }}>
            <a href="/" style={{ color: "#c5a15a" }}>Back to Website</a>
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <header className="admin-header">
        <a href="/" className="admin-logo">CUT<span>BOOK.</span></a>
        <div>
          <button onClick={logout}>LOGOUT</button>
          <a href="/" className="back-link">Back to Website</a>
        </div>
      </header>

      <main className="admin-content">
        <p className="admin-eyebrow">MANAGEMENT PANEL</p>
        <h1>APPOINTMENT <span>DASHBOARD.</span></h1>
        <p className="admin-subtitle">Welcome, {username}. Manage customer bookings.</p>

        <div className="admin-stats">
          <div className="admin-stat-card">
            <p>TOTAL APPOINTMENTS</p>
            <h2>{appointments.length}</h2>
          </div>
        </div>

        <div className="appointments-heading">
          <h2>ALL BOOKINGS</h2>
          <button onClick={loadAppointments} disabled={loading}>
            {loading ? "LOADING..." : "REFRESH"}
          </button>
        </div>

        {error && <p className="admin-error">{error}</p>}
        {loading && <p>Loading appointments...</p>}

        {!loading && appointments.length === 0 && (
          <p className="empty-message">No appointments found.</p>
        )}

        {appointments.length > 0 && (
          <div className="table-wrapper">
            <table className="appointments-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>CUSTOMER</th>
                  <th>PHONE</th>
                  <th>SERVICE</th>
                  <th>DATE</th>
                  <th>TIME</th>
                  <th>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map(a => (
                  <tr key={a.id}>
                    <td>#{a.id}</td>
                    <td>{a.customerName}</td>
                    <td>{a.phone}</td>
                    <td>{a.service}</td>
                    <td>{a.appointmentDate}</td>
                    <td>{a.appointmentTime}</td>
                    <td>
                      <button
                        className="cancel-booking-button"
                        onClick={() => cancelAppointment(a.id)}
                        disabled={deletingId === a.id}
                      >
                        {deletingId === a.id ? "CANCELLING..." : "CANCEL"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;


import { Link, useLocation, useNavigate } from "react-router-dom";

export default function CustomerDashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const customer = location.state?.customer;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080808",
      color: "white",
      padding: "30px 7%",
      fontFamily: "Arial"
    }}>
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid #333"
      }}>
        <h1 style={{ color: "#c5a15a" }}>CUTBOOK.</h1>
        <button onClick={() => navigate("/client/login")}>
          LOG OUT
        </button>
      </header>

      <main style={{ paddingTop: 50 }}>
        <p style={{ color: "#c5a15a" }}>CUSTOMER PORTAL</p>
        <h1>Welcome, {customer?.fullName || "Customer"}!</h1>
        <p>Your personal grooming space.</p>

        <section style={{
          background: "#171717",
          padding: 25,
          marginTop: 30,
          border: "1px solid #c5a15a"
        }}>
          <h2>Book an Appointment</h2>
          <Link to="/home" style={{ color: "#c5a15a" }}>
            BOOK NOW →
          </Link>
        </section>

        <section style={{
          background: "#171717",
          padding: 25,
          marginTop: 20
        }}>
          <h2>My Profile</h2>
          <p>Name: {customer?.fullName || "Not available"}</p>
          <p>Email: {customer?.email || "Not available"}</p>
          <p>Phone: {customer?.phone || "Not available"}</p>
        </section>
      </main>
    </div>
  );
}

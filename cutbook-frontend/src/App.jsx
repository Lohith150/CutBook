import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import AdminDashboard from "./AdminDashboard.jsx";
import Welcome from "./Welcome.jsx";
import ClientAccess from "./ClientAccess.jsx";
import CustomerRegister from "./CustomerRegister.jsx";
import ClientLogin from "./ClientLogin.jsx";
import CustomerDashboard from "./CustomerDashboard.jsx";
import "./App.css";

const services = [
  {
    id: 1,
    name: "Classic Haircut",
    description: "A clean, timeless haircut tailored to you.",
    price: 250,
    duration: "30 min",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=700",
  },
  {
    id: 2,
    name: "Fade Haircut",
    description: "Sharp fades with a perfectly blended finish.",
    price: 350,
    duration: "45 min",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=700",
  },
  {
    id: 3,
    name: "Beard Styling",
    description: "Professional beard shaping and grooming.",
    price: 200,
    duration: "25 min",
    image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=700",
  },
];

const timeSlots = [
  "09:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "01:00 PM", "02:00 PM",
  "03:00 PM", "04:00 PM", "05:00 PM",
  "06:00 PM", "07:00 PM",
];

function App() {
  const [selectedService, setSelectedService] = useState(services[0]);
  const [selectedTime, setSelectedTime] = useState("");
  const [date, setDate] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [confirmation, setConfirmation] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState("");

  const today = new Date().toLocaleDateString("en-CA");

  async function handleBooking(event) {
    event.preventDefault();

    if (!selectedTime || !date) {
      alert("Please select an appointment date and time.");
      return;
    }

    setBookingLoading(true);
    setBookingError("");

    try {
      const response = await fetch("https://cutbook-backend.onrender.com/api/appointments", {
        credentials: "include",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerName: customerName,
          phone: phone,
          service: selectedService.name,
          appointmentDate: date,
          appointmentTime: selectedTime,
        }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          typeof result === "string"
            ? result
            : "Booking failed. Please try again."
        );
      }

      setConfirmation(true);
    } catch (error) {
      setBookingError(error.message || "Cannot connect to the server.");
    } finally {
      setBookingLoading(false);
    }
  }

  function scrollToBooking() {
    document.getElementById("booking")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route
        path="/home"
        element={
          <div className="app">
            <nav className="navbar">
              <a href="#" className="logo">
                CUT<span>BOOK.</span>
              </a>

              <div className="nav-links">
                <a href="#home">Home</a>
                <a href="#services">Services</a>
                <a href="#about">About</a>
              </div>

              <button className="nav-button" onClick={scrollToBooking}>
                Book Appointment â†’
              </button>
            </nav>

            <main>
              <section className="hero" id="home">
                <div className="hero-content">
                  <p className="eyebrow">âœ¦ THE ART OF GROOMING</p>

                  <h1>
                    YOUR STYLE.
                    <br />
                    YOUR <span>STATEMENT.</span>
                  </h1>

                  <p className="hero-description">
                    More than just a haircut. Experience precision,
                    personality and premium grooming with the best
                    barbers in town.
                  </p>

                  <div className="hero-actions">
                    <button className="primary-button" onClick={scrollToBooking}>
                      Book Your Slot <span>â†’</span>
                    </button>
                    <a href="#services" className="text-link">
                      Explore Services â†’
                    </a>
                  </div>

                  <div className="hero-stats">
                    <div>
                      <h3>10+</h3>
                      <p>Years Experience</p>
                    </div>
                    <div>
                      <h3>2K+</h3>
                      <p>Happy Customers</p>
                    </div>
                    <div>
                      <h3>5â˜…</h3>
                      <p>Customer Rating</p>
                    </div>
                  </div>
                </div>

                <div className="hero-image">
                  <img
                    src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200"
                    alt="Professional barber shop"
                  />
                  <div className="image-label">
                    <span>01 / PREMIUM GROOMING</span>
                    <strong>Look sharp. Feel confident.</strong>
                  </div>
                </div>
              </section>

              <section className="services section" id="services">
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">WHAT WE OFFER</p>
                    <h2>OUR SERVICES<span>.</span></h2>
                  </div>
                  <p>
                    Expert hands. Premium products.
                    A look that speaks for itself.
                  </p>
                </div>

                <div className="service-grid">
                  {services.map((service) => (
                    <article className="service-card" key={service.id}>
                      <div className="service-image">
                        <img src={service.image} alt={service.name} />
                      </div>

                      <div className="service-info">
                        <div className="service-top">
                          <h3>{service.name}</h3>
                          <span>â‚¹{service.price}</span>
                        </div>

                        <p>{service.description}</p>

                        <div className="service-bottom">
                          <span>Â· {service.duration}</span>
                          <button
                            onClick={() => {
                              setSelectedService(service);
                              scrollToBooking();
                            }}
                          >
                            BOOK NOW â†’
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="booking-section section" id="booking">
                <div className="booking-intro">
                  <p className="eyebrow">YOUR NEXT LOOK STARTS HERE</p>
                  <h2>RESERVE YOUR <span>CHAIR.</span></h2>
                  <p>
                    Choose your service, pick a time and let our
                    professionals take care of the rest.
                  </p>
                </div>

                <div className="booking-card">
                  {confirmation ? (
                    <div className="success-message">
                      <div className="success-icon">âœ“</div>
                      <h2>Booking Confirmed!</h2>
                      <p>
                        Thank you, {customerName}. Your appointment
                        has been saved successfully.
                      </p>
                      <div className="booking-summary">
                        <p>Service: {selectedService.name}</p>
                        <p>Date: {date}</p>
                        <p>Time: {selectedTime}</p>
                        <p>Price: â‚¹{selectedService.price}</p>
                      </div>
                      <button
                        className="primary-button"
                        onClick={() => {
                          setConfirmation(false);
                          setSelectedTime("");
                          setDate("");
                          setCustomerName("");
                          setPhone("");
                          setSelectedService(services[0]);
                        }}
                      >
                        Make Another Booking
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleBooking}>
                      <h3>BOOK AN APPOINTMENT</h3>
                      {bookingError && (
                        <p role="alert" className="booking-error">
                          {bookingError}
                        </p>
                      )}

                      <label>Your Name</label>
                      <input
                        type="text"
                        placeholder="Enter your full name"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        required
                      />

                      <label>Phone Number</label>
                      <input
                        type="tel"
                        placeholder="Enter your phone number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        pattern="[0-9]{10}"
                        title="Enter a 10-digit phone number"
                        required
                      />

                      <label>Select Service</label>
                      <select
                        value={selectedService.id}
                        onChange={(e) =>
                          setSelectedService(
                            services.find(
                              (s) => s.id === Number(e.target.value)
                            )
                          )
                        }
                      >
                        {services.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.name} - â‚¹{service.price}
                          </option>
                        ))}
                      </select>

                      <label>Appointment Date</label>
                      <input
                        type="date"
                        min={today}
                        value={date}
                        onChange={(e) => {
                          setDate(e.target.value);
                          setSelectedTime("");
                        }}
                        required
                      />

                      <label>Choose Time</label>
                      <div className="time-grid">
                        {timeSlots.map((time) => (
                          <button
                            type="button"
                            key={time}
                            className={
                              selectedTime === time
                                ? "time-slot selected"
                                : "time-slot"
                            }
                            onClick={() => setSelectedTime(time)}
                          >
                            {time}
                          </button>
                        ))}
                      </div>

                      <div className="booking-total">
                        <span>Total Amount</span>
                        <strong>â‚¹{selectedService.price}</strong>
                      </div>

                      <button
                        className="primary-button submit-button"
                        type="submit"
                        disabled={bookingLoading}
                      >
                        {bookingLoading
                          ? "Saving Booking..."
                          : "Confirm Booking â†’"}
                      </button>
                    </form>
                  )}
                </div>
              </section>

              <section className="about section" id="about">
                <p className="eyebrow">THE CUTBOOK EXPERIENCE</p>
                <h2>GOOD HAIR. GOOD MOOD. <span>GOOD DAY.</span></h2>
                <p>
                  We believe grooming is more than a routine.
                  It's an expression of who you are.
                </p>
                <button className="primary-button" onClick={scrollToBooking}>
                  Find Your Appointment â†’
                </button>
              </section>
            </main>

            <footer className="footer">
              <a href="#" className="logo">
                CUT<span>BOOK.</span>
              </a>
              <p>Â© 2026 CutBook. All rights reserved.</p>
              <p>Crafted for a sharper you.</p>
            </footer>
          </div>
        }
      />

      <Route path="/client" element={<ClientAccess />} />
      <Route path="/register" element={<CustomerRegister />} />
      <Route path="/client/login" element={<ClientLogin />} />
      <Route path="/customer-dashboard" element={<CustomerDashboard />} />
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  );
}

export default App;





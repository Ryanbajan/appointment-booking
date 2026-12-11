
import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [appointment, setAppointment] = useState(null);

  const today = new Date().toLocaleDateString("en-CA");

  const handleBooking = (e) => {
    e.preventDefault();

    setAppointment({
      name,
      date,
      time
    });

    setName("");
    setDate("");
    setTime("");
  };

  return (
    <div className="page">
      <div className="booking-container">

        <header>
          <span className="subtitle">APPOINTMENT SYSTEM</span>
          <h1>Book an Appointment</h1>
          <p>Schedule your appointment in just a few steps.</p>
        </header>

        <div className="booking-card">
          <div className="card-heading">
            <div className="calendar-icon">📅</div>
            <div>
              <h2>Appointment Details</h2>
              <p>Please complete all required fields.</p>
            </div>
          </div>

          <form onSubmit={handleBooking}>

            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Appointment Date</label>
              <input
                type="date"
                min={today}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Appointment Time</label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />
            </div>

            <button type="submit">
              Confirm Appointment →
            </button>

          </form>

          {appointment && (
            <div className="confirmation">
              <div className="success-icon">✓</div>
              <h3>Appointment confirmed!</h3>
              <p>Your appointment has been successfully booked.</p>

              <div className="appointment-details">
                <p><strong>Name:</strong> {appointment.name}</p>
                <p><strong>Date:</strong> {appointment.date}</p>
                <p><strong>Time:</strong> {appointment.time}</p>
              </div>
            </div>
          )}
        </div>

        <footer>
          © 2026 Appointment Booking System
        </footer>

      </div>
    </div>
  );
}

export default App;

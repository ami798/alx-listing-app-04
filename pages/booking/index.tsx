import { useState } from "react";
import axios from "axios";

export default function BookingPage() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post("/api/bookings", { name, date });
      setMessage("Booking successful!");
    } catch (err) {
      setMessage("Booking failed.");
    }
  };

  return (
    <div>
      <h1>Book a Property</h1>
      <form onSubmit={handleSubmit}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Name" />
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <button type="submit">Book</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

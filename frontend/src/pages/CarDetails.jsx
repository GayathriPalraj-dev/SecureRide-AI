import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../api";
import Message from "../components/Message";
import Spinner from "../components/Spinner";
import { useAuth } from "../context/AuthContext";

export default function CarDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [car, setCar] = useState(null);
  const [dates, setDates] = useState({ pickupDate: "", dropoffDate: "" });
  const [status, setStatus] = useState({ error: "", success: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest(`/cars/${id}`)
      .then(setCar)
      .catch((err) => setStatus({ error: err.message, success: "" }))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleBook(event) {
    event.preventDefault();
    setStatus({ error: "", success: "" });
    if (!user) {
      navigate("/login");
      return;
    }
    if (!dates.pickupDate || !dates.dropoffDate || dates.dropoffDate <= dates.pickupDate) {
      setStatus({ error: "Choose valid pickup and drop-off dates.", success: "" });
      return;
    }

    try {
      const booking = await apiRequest("/bookings", {
        method: "POST",
        body: JSON.stringify({ carId: id, ...dates })
      });
      await apiRequest("/payments/create-payment-intent", {
        method: "POST",
        body: JSON.stringify({ bookingId: booking._id })
      });
      setStatus({ success: "Booking confirmed successfully.", error: "" });
    } catch (err) {
      setStatus({ error: err.message, success: "" });
    }
  }

  if (loading) return <section className="container page"><Spinner /></section>;
  if (!car) return <section className="container page"><Message type="error">{status.error}</Message></section>;

  return (
    <section className="container page details-grid">
      <img className="details-image" src={car.imageUrl} alt={`${car.brand} ${car.name}`} />
      <div className="details-content">
        <p className="eyebrow">{car.brand} · {car.type}</p>
        <h1>{car.name}</h1>
        <p className="muted">{car.location} · {car.fuelType} · {car.seats} seats</p>
        <strong className="price">₹{car.pricePerDay}/day</strong>
        <Message type="error">{status.error}</Message>
        <Message type="success">{status.success}</Message>
        <form className="booking-box" onSubmit={handleBook}>
          <label>Pickup Date<input type="date" value={dates.pickupDate} onChange={(e) => setDates({ ...dates, pickupDate: e.target.value })} /></label>
          <label>Drop-off Date<input type="date" value={dates.dropoffDate} onChange={(e) => setDates({ ...dates, dropoffDate: e.target.value })} /></label>
          <button className="button primary">Book Car</button>
        </form>
        <Link to="/cars" className="button ghost">Back to Cars</Link>
      </div>
    </section>
  );
}

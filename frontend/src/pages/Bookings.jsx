import { useEffect, useState } from "react";
import { apiRequest } from "../api";
import Message from "../components/Message";
import Spinner from "../components/Spinner";

export default function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  function loadBookings() {
    setLoading(true);
    apiRequest("/bookings/my")
      .then(setBookings)
      .catch((err) => setMessage(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(loadBookings, []);

  async function cancelBooking(id) {
    try {
      await apiRequest(`/bookings/${id}/cancel`, { method: "PATCH" });
      setMessage("Booking cancelled.");
      loadBookings();
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <section className="container page">
      <div className="page-heading"><div><p className="eyebrow">Your trips</p><h1>Booking History</h1></div></div>
      <Message>{message}</Message>
      {loading ? <Spinner /> : (
        <div className="responsive-table">
          <table>
            <thead><tr><th>Car</th><th>Dates</th><th>Amount</th><th>Status</th><th>Payment</th><th>Action</th></tr></thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking._id}>
                  <td>{booking.car?.brand} {booking.car?.name}</td>
                  <td>{new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}</td>
                  <td>₹{booking.totalAmount}</td>
                  <td><span className="badge">{booking.status}</span></td>
                  <td><span className="badge accent">{booking.paymentStatus}</span></td>
                  <td>{booking.status !== "cancelled" && <button className="button ghost small" onClick={() => cancelBooking(booking._id)}>Cancel</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {!loading && bookings.length === 0 && <Message>No bookings yet.</Message>}
    </section>
  );
}

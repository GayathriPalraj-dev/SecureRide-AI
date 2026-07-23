import { useEffect, useState } from "react";
import { apiRequest } from "../api";
import Message from "../components/Message";
import Spinner from "../components/Spinner";

const emptyCar = {
  name: "",
  brand: "",
  location: "",
  type: "",
  fuelType: "",
  seats: 5,
  pricePerDay: 1000,
  imageUrl: ""
};

export default function AdminDashboard() {
  const [cars, setCars] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [carForm, setCarForm] = useState(emptyCar);
  const [editingId, setEditingId] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  function loadAdminData() {
    setLoading(true);
    Promise.all([apiRequest("/cars"), apiRequest("/bookings"), apiRequest("/users")])
      .then(([carsData, bookingsData, usersData]) => {
        setCars(carsData);
        setBookings(bookingsData);
        setUsers(usersData);
      })
      .catch((err) => setMessage(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(loadAdminData, []);

  async function saveCar(event) {
    event.preventDefault();
    try {
      const path = editingId ? `/cars/${editingId}` : "/cars";
      const method = editingId ? "PUT" : "POST";
      await apiRequest(path, { method, body: JSON.stringify(carForm) });
      setMessage(editingId ? "Car updated." : "Car added.");
      setCarForm(emptyCar);
      setEditingId("");
      loadAdminData();
    } catch (err) {
      setMessage(err.message);
    }
  }

  function editCar(car) {
    setEditingId(car._id);
    setCarForm({
      name: car.name,
      brand: car.brand,
      location: car.location,
      type: car.type,
      fuelType: car.fuelType,
      seats: car.seats,
      pricePerDay: car.pricePerDay,
      imageUrl: car.imageUrl
    });
  }

  async function deleteCar(id) {
    try {
      await apiRequest(`/cars/${id}`, { method: "DELETE" });
      setMessage("Car deleted.");
      loadAdminData();
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function deleteUser(id) {
    try {
      await apiRequest(`/users/${id}`, { method: "DELETE" });
      setMessage("User deleted.");
      loadAdminData();
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <section className="container page admin-page">
      <div className="page-heading"><div><p className="eyebrow">Operations</p><h1>Admin Dashboard</h1></div></div>
      <Message>{message}</Message>
      {loading ? <Spinner /> : (
        <>
          <form className="admin-form" onSubmit={saveCar}>
            <h2>{editingId ? "Edit Car" : "Add Car"}</h2>
            {Object.keys(emptyCar).map((key) => (
              <label key={key}>{key.replace(/([A-Z])/g, " $1")}
                <input
                  type={["seats", "pricePerDay"].includes(key) ? "number" : "text"}
                  value={carForm[key]}
                  onChange={(e) => setCarForm({ ...carForm, [key]: e.target.value })}
                  required
                />
              </label>
            ))}
            <div className="row-actions">
              <button className="button primary">{editingId ? "Update Car" : "Add Car"}</button>
              {editingId && <button type="button" className="button ghost" onClick={() => { setEditingId(""); setCarForm(emptyCar); }}>Clear</button>}
            </div>
          </form>

          <AdminTable title="Cars" headers={["Car", "Type", "Price", "Actions"]}>
            {cars.map((car) => (
              <tr key={car._id}>
                <td>{car.brand} {car.name}</td><td>{car.type}</td><td>₹{car.pricePerDay}</td>
                <td className="row-actions"><button className="button ghost small" onClick={() => editCar(car)}>Edit</button><button className="button danger small" onClick={() => deleteCar(car._id)}>Delete</button></td>
              </tr>
            ))}
          </AdminTable>

          <AdminTable title="All Bookings" headers={["User", "Car", "Dates", "Status"]}>
            {bookings.map((booking) => (
              <tr key={booking._id}>
                <td>{booking.user?.name || "User"}</td><td>{booking.car?.brand} {booking.car?.name}</td><td>{new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}</td><td>{booking.status}</td>
              </tr>
            ))}
          </AdminTable>

          <AdminTable title="Users" headers={["Name", "Email", "Role", "Action"]}>
            {users.map((appUser) => (
              <tr key={appUser._id}>
                <td>{appUser.name}</td><td>{appUser.email}</td><td>{appUser.role}</td><td><button className="button danger small" onClick={() => deleteUser(appUser._id)}>Delete</button></td>
              </tr>
            ))}
          </AdminTable>
        </>
      )}
    </section>
  );
}

function AdminTable({ title, headers, children }) {
  return (
    <section className="admin-section">
      <h2>{title}</h2>
      <div className="responsive-table">
        <table>
          <thead><tr>{headers.map((header) => <th key={header}>{header}</th>)}</tr></thead>
          <tbody>{children}</tbody>
        </table>
      </div>
    </section>
  );
}

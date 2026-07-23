import { Link } from "react-router-dom";

export default function CarCard({ car }) {
  return (
    <article className="car-card">
      <img src={car.imageUrl} alt={`${car.brand} ${car.name}`} />
      <div className="car-card-body">
        <div>
          <p className="eyebrow">{car.brand} · {car.type}</p>
          <h3>{car.name}</h3>
        </div>
        <div className="car-meta">
          <span>{car.location}</span>
          <span>{car.fuelType}</span>
          <span>{car.seats} seats</span>
        </div>
        <div className="card-footer">
          <strong>₹{car.pricePerDay}/day</strong>
          <Link className="button primary small" to={`/cars/${car._id}`}>View</Link>
        </div>
      </div>
    </article>
  );
}

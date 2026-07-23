import React, { useEffect, useMemo, useState } from "react";
import { apiRequest } from "../api";
import CarCard from "../components/CarCard";
import Message from "../components/Message";
import Spinner from "../components/Spinner";

export default function Cars() {
  const [cars, setCars] = useState([]);
  const [filters, setFilters] = useState({ brand: "", type: "", maxPrice: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest("/cars")
      .then(setCars)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const brandMatch = car.brand.toLowerCase().includes(filters.brand.toLowerCase());
      const typeMatch = !filters.type || car.type === filters.type;
      const priceMatch = !filters.maxPrice || car.pricePerDay <= Number(filters.maxPrice);
      return brandMatch && typeMatch && priceMatch;
    });
  }, [cars, filters]);

  const types = [...new Set(cars.map((car) => car.type))];

  return (
    <section className="container page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Available fleet</p>
          <h1>Browse Cars</h1>
        </div>
      </div>
      <div className="filters">
        <input placeholder="Search brand" value={filters.brand} onChange={(e) => setFilters({ ...filters, brand: e.target.value })} />
        <select value={filters.type} onChange={(e) => setFilters({ ...filters, type: e.target.value })}>
          <option value="">All types</option>
          {types.map((type) => <option key={type} value={type}>{type}</option>)}
        </select>
        <input type="number" placeholder="Max price" value={filters.maxPrice} onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })} />
      </div>
      <Message type="error">{error}</Message>
      {loading ? <Spinner /> : <div className="car-grid">{filteredCars.map((car) => <CarCard key={car._id} car={car} />)}</div>}
      {!loading && filteredCars.length === 0 && <Message>No cars match your filters.</Message>}
    </section>
  );
}

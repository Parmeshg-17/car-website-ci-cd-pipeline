import React, { useState } from 'react';
import { Car } from '../data/carsData';
import '../styles/CarCard.css';

interface CarCardProps {
  car: Car;
  onSelect: (car: Car) => void;
}

const CarCard: React.FC<CarCardProps> = ({ car, onSelect }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`car-card ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="car-image">
        <img src={car.image} alt={car.name} />
        <div className="car-badge">{car.year}</div>
      </div>

      <div className="car-info">
        <h3>{car.name}</h3>
        <p className="model">{car.brand} {car.model}</p>

        <div className="specs-quick">
          <span>⚡ {car.specifications.horsepower} hp</span>
          <span>🏁 {car.specifications.acceleration}</span>
        </div>

        <div className="car-price">${car.price.toLocaleString()}</div>

        <button
          className="btn-details"
          onClick={() => onSelect(car)}
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default CarCard;

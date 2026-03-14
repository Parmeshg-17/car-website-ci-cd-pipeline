import React from 'react';
import { Car } from '../data/carsData';
import '../styles/CarDetails.css';

interface CarDetailsProps {
  car: Car;
  onBack: () => void;
}

const CarDetails: React.FC<CarDetailsProps> = ({ car, onBack }) => {
  return (
    <div className="car-details-modal">
      <div className="details-overlay" onClick={onBack}></div>
      <div className="details-card">
        <button className="close-btn" onClick={onBack}>✕</button>

        <div className="details-container">
          <div className="details-image">
            <img src={car.image} alt={car.name} />
            <div className="image-badge">{car.year}</div>
          </div>

          <div className="details-content">
            <h2>{car.name}</h2>
            <p className="details-brand">{car.brand} {car.model}</p>

            <div className="price-section">
              <span className="price-label">Starting at</span>
              <p className="details-price">${car.price.toLocaleString()}</p>
            </div>

            <p className="description">{car.description}</p>

            <div className="specifications">
              <h3>Specifications</h3>
              <div className="specs-grid">
                <div className="spec-item">
                  <span className="spec-label">Engine</span>
                  <span className="spec-value">{car.specifications.engine}</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Horsepower</span>
                  <span className="spec-value">{car.specifications.horsepower} hp</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Torque</span>
                  <span className="spec-value">{car.specifications.torque} lb-ft</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">0-60 mph</span>
                  <span className="spec-value">{car.specifications.acceleration}</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Top Speed</span>
                  <span className="spec-value">{car.specifications.topSpeed} mph</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Transmission</span>
                  <span className="spec-value">{car.specifications.transmission}</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Drive Type</span>
                  <span className="spec-value">{car.specifications.driveType}</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Fuel Economy</span>
                  <span className="spec-value">{car.specifications.fuelEconomy}</span>
                </div>
              </div>
            </div>

            <div className="features">
              <h3>Features & Amenities</h3>
              <ul className="features-list">
                {car.features.map((feature, index) => (
                  <li key={index}>
                    <span className="feature-icon">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="action-buttons">
              <button className="btn btn-primary">Request Test Drive</button>
              <button className="btn btn-secondary">Contact Sales</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;

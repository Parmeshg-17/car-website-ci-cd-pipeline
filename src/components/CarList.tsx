import React, { useState } from 'react';
import { Car, carsData } from '../data/carsData';
import CarCard from './CarCard';
import CarDetails from './CarDetails';
import '../styles/CarList.css';

const CarList: React.FC = () => {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [filter, setFilter] = useState('all');

  const filteredCars = filter === 'all'
    ? carsData
    : carsData.filter(car => car.brand.toLowerCase() === filter.toLowerCase());

  const brands = Array.from(new Set(carsData.map(car => car.brand)));

  return (
    <section className="car-list" id="cars">
      <div className="container">
        <h2 className="section-title">Our Inventory</h2>

        {selectedCar ? (
          <CarDetails
            car={selectedCar}
            onBack={() => setSelectedCar(null)}
          />
        ) : (
          <>
            <div className="filter-section">
              <button
                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
              >
                All Brands
              </button>
              {brands.map(brand => (
                <button
                  key={brand}
                  className={`filter-btn ${filter.toLowerCase() === brand.toLowerCase() ? 'active' : ''}`}
                  onClick={() => setFilter(brand)}
                >
                  {brand}
                </button>
              ))}
            </div>

            <div className="cars-grid">
              {filteredCars.map(car => (
                <CarCard
                  key={car.id}
                  car={car}
                  onSelect={setSelectedCar}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default CarList;

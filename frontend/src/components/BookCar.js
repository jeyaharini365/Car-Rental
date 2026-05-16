// File: BookCar.js

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const BookCar = () => {
  const { carId } = useParams();
  const [car, setCar] = useState(null);
  const [days, setDays] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/cars/${carId}`);
        setCar(response.data);
      } catch (error) {
        console.error('Error loading car:', error);
      }
    };

    fetchCar();
  }, [carId]);

  useEffect(() => {
    if (car && car.price_per_day) {
      const price = Number(car.price_per_day);
      setTotal(price * days);
    }
  }, [car, days]);

  if (!car) return <div>Loading...</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>Book Car: {car.name}</h2>
      <p>
        Price per day: ₹{Number(car.price_per_day).toFixed(2)}
      </p>

      <label>
        Number of days:
        <input
          type="number"
          min="1"
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
        />
      </label>

      <h3>Total: ₹{total.toFixed(2)}</h3>
      <button
        onClick={() => alert(`Car ${car.name} booked for ${days} days! Total: ₹${total}`)}
      >
        Confirm Booking
      </button>
    </div>
  );
};

export default BookCar;

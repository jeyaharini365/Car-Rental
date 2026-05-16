// Home.js or CarList.js

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import BookCar from './BookCar';

const CarList = () => {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/cars')
      .then(res => setCars(res.data))
      .catch(err => console.error('Error loading cars', err));
  }, []);

  return (
    <div>
      <h2>🚗 Available Cars</h2>
      {cars.map(car => (
        <BookCar key={car.id} car={car} />
      ))}
    </div>
  );
};

export default CarList;

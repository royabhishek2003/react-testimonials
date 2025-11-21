import { useState } from 'react'
import './App.css'
import reviews from './data';
import Testimonial from './components/Testimonial'

function App() {
  return (
      <div className="testimonial-section">
        <h1 className="title">Our Testimonial</h1>
        <div className="testimonial-container">
          <Testimonial reviews={reviews} />
        </div>
    </div>
  );
}


export default App

import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to <span className="highlight">Agrolink</span>
          </h1>
          <p className="hero-subtitle">
            Bridging the gap between farmers and consumers. 
            Fresh produce, fair prices, sustainable future.
          </p>
          <div className="hero-buttons">
            <Link to="/products" className="btn btn-primary">
              Explore Products
            </Link>
            <Link to="/dashboard" className="btn btn-secondary">
              View Dashboard
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <div className="placeholder-image">🌾</div>
        </div>
      </section>

      <section className="features">
        <div className="feature-card card">
          <h3>🚜 Direct from Farmers</h3>
          <p>Connect directly with local farmers and get fresh produce.</p>
        </div>
        <div className="feature-card card">
          <h3>💰 Fair Pricing</h3>
          <p>Eliminate middlemen and ensure fair prices for everyone.</p>
        </div>
        <div className="feature-card card">
          <h3>🌱 Sustainable</h3>
          <p>Support sustainable farming practices and local agriculture.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;

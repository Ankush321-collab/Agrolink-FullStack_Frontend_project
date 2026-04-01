import React, { useState, useEffect } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setProducts([
        { id: 1, name: 'Organic Tomatoes', price: '$3.99/kg', farmer: 'John Doe', image: '🍅' },
        { id: 2, name: 'Fresh Wheat', price: '$2.49/kg', farmer: 'Jane Smith', image: '🌾' },
        { id: 3, name: 'Organic Carrots', price: '$1.99/kg', farmer: 'Mike Johnson', image: '🥕' },
        { id: 4, name: 'Fresh Corn', price: '$1.49/ear', farmer: 'Sarah Williams', image: '🌽' },
        { id: 5, name: 'Organic Apples', price: '$4.99/kg', farmer: 'Tom Brown', image: '🍎' },
        { id: 6, name: 'Fresh Potatoes', price: '$2.99/kg', farmer: 'Emily Davis', image: '🥔' },
      ]);
      setLoading(false);
    }, 800);
  }, []);

  if (loading) {
    return <LoadingSpinner text="Loading products..." />;
  }

  return (
    <div className="products">
      <div className="products-header">
        <h1>Our Products</h1>
        <div className="search-bar">
          <input 
            type="text" 
            placeholder="Search products..." 
            className="search-input"
          />
        </div>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card card">
            <div className="product-image">{product.image}</div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="product-farmer">by {product.farmer}</p>
              <p className="product-price">{product.price}</p>
              <button className="btn btn-primary product-btn">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;

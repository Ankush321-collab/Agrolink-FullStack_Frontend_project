import React, { useState, useEffect } from 'react';
import axios from 'axios';
import React, { useState } from 'react';
import { useFarmers } from '../../hooks/useFarmers';
import { useErrorHandler } from '../../hooks/useErrorHandler';
import FarmerService from '../../services/farmer.service';
import { validateFarmerData } from '../../utils/validators';
import { formatDate, formatPhoneNumber } from '../../utils/formatters';
 import './FarmerDashboard.css';
 
 const FarmerDashboard = () => {
  const [farmers, setFarmers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { farmers, loading, pagination, refresh, updateParams } = useFarmers({ limit: 20 });
   const [searchTerm, setSearchTerm] = useState('');
  const { handleError, handleSuccess } = useErrorHandler();
 
  useEffect(() => {
    fetchFarmers();
  }, []);

  const fetchFarmers = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/farmers', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFarmers(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch farmers');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    updateParams({ search: e.target.value });
  };
  
  const handleDelete = async (farmerId) => {
     if (!window.confirm('Delete this farmer?')) return;
    
     try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/farmers/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFarmers(farmers.filter(f => f._id !== id));
    } catch (err) {
      alert('Failed to delete farmer');
      await FarmerService.deleteFarmer(farmerId);
      handleSuccess('Farmer deleted successfully');
      refresh();
    } catch (error) {
      handleError(error);
     }
   };
 
  const filteredFarmers = farmers.filter(farmer =>
    farmer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    farmer.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

   if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;
 
   return (
     <div className="farmer-dashboard">
       <h2>Farmer Management</h2>
       <input
         type="text"
         placeholder="Search farmers..."
         value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onChange={handleSearch}
         className="search-input"
       />
       <div className="farmer-grid">
        {filteredFarmers.map(farmer => (
        {farmers.map(farmer => (
           <div key={farmer._id} className="farmer-card">
             <h3>{farmer.name}</h3>
            <p>Phone: {farmer.phone}</p>
            <p>Phone: {formatPhoneNumber(farmer.phone)}</p>
             <p>Location: {farmer.location}</p>
            <p>Joined: {new Date(farmer.createdAt).toLocaleDateString()}</p>
            <p>Joined: {formatDate(farmer.createdAt)}</p>
             <button onClick={() => handleDelete(farmer._id)}>Delete</button>
           </div>
         ))}
       </div>
      <div className="pagination">
        <span>Page {pagination.page} of {pagination.pages}</span>
      </div>
     </div>
   );
 };
 
 export default FarmerDashboard;

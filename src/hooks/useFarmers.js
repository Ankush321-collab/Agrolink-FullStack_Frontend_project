import { useState, useEffect, useCallback } from 'react';
import FarmerService from '../services/farmer.service';
import { useErrorHandler } from './useErrorHandler';

export const useFarmers = (initialParams = {}) => {
  const [farmers, setFarmers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({ page: 1, total: 0, pages: 0 });
  const [params, setParams] = useState(initialParams);
  const { handleError } = useErrorHandler();

  const fetchFarmers = useCallback(async () => {
    setLoading(true);
    try {
      const response = await FarmerService.getAllFarmers(params);
      setFarmers(response.data);
      setPagination(response.pagination);
    } catch (error) {
      handleError(error);
    } finally {
      setLoading(false);
    }
  }, [params, handleError]);

  useEffect(() => {
    fetchFarmers();
  }, [fetchFarmers]);

  const refresh = () => fetchFarmers();
  
  const updateParams = (newParams) => {
    setParams(prev => ({ ...prev, ...newParams, page: 1 }));
  };

  return { farmers, loading, pagination, refresh, updateParams, params };
};

export const useFarmer = (id) => {
  const [farmer, setFarmer] = useState(null);
  const [loading, setLoading] = useState(true);
  const { handleError } = useErrorHandler();

  useEffect(() => {
    if (!id) return;
    FarmerService.getFarmerById(id)
      .then(data => setFarmer(data))
      .catch(handleError)
      .finally(() => setLoading(false));
  }, [id, handleError]);

  return { farmer, loading };
};

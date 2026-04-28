import apiClient from './client';
import { Product } from '@/types';

export const fetchProducts = async (params?: {
  category?: string;
  search?: string;
  page?: number;
  limit?: number;
}): Promise<Product[]> => {
  const response = await apiClient.get('/products', { params });
  return response.data;
};

export const fetchProductById = async (id: string): Promise<Product> => {
  const response = await apiClient.get(`/products/${id}`);
  return response.data;
};

export const createProduct = async (data: Omit<Product, 'id'>): Promise<Product> => {
  const response = await apiClient.post('/products', data);
  return response.data;
};

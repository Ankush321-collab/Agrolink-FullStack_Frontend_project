import { useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchProducts, fetchProductById } from '@/api/products';
import { Product } from '@/types';

export const useProducts = (params?: { category?: string; search?: string }) => {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => fetchProducts(params),
    staleTime: 5 * 60 * 1000,
  });
};

export const useProduct = (id: string) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProductById(id),
    enabled: !!id,
    staleTime: 10 * 60 * 1000,
  });
};

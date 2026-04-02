import apiClient from './api.config';

const ProductService = {
  async getProducts(filters = {}) {
    const queryString = new URLSearchParams(filters).toString();
    return apiClient.get(`/products?${queryString}`);
  },

  async getProductById(id) {
    return apiClient.get(`/products/${id}`);
  },

  async createProduct(productData) {
    const formData = new FormData();
    Object.keys(productData).forEach(key => {
      formData.append(key, productData[key]);
    });
    return apiClient.post('/products', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },

  async getCategories() {
    return apiClient.get('/products/categories');
  }
};

export default ProductService;

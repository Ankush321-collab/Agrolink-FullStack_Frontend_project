import apiClient from './api.config';

const FarmerService = {
  async getAllFarmers(params = {}) {
    const { page = 1, limit = 10, search = '', cropType = '' } = params;
    const queryParams = new URLSearchParams({ page, limit, search, cropType });
    return apiClient.get(`/farmers?${queryParams}`);
  },

  async getFarmerById(id) {
    return apiClient.get(`/farmers/${id}`);
  },

  async createFarmer(farmerData) {
    return apiClient.post('/farmers', farmerData);
  },

  async updateFarmer(id, farmerData) {
    return apiClient.put(`/farmers/${id}`, farmerData);
  },

  async deleteFarmer(id) {
    return apiClient.delete(`/farmers/${id}`);
  },

  async getFarmerStats(farmerId) {
    return apiClient.get(`/farmers/${farmerId}/stats`);
  }
};

export default FarmerService;

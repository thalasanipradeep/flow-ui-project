import api from '../utils/api';

export const resourceService = {
  // Get all resources
  getAll: () => api.get('/resources'),
  
  // Get single resource
  getById: (id) => api.get(`/resources/${id}`),
  
  // Book resource
  book: (bookingData) => api.post('/resources/book', bookingData),
  
  // Cancel booking
  cancel: (resourceId, bookingId) => 
    api.put(`/resources/${resourceId}/cancel`, { bookingId }),
  
  // Search resources
  search: (query) => api.get(`/resources/search?query=${query}`),
  
  // Filter resources
  filter: (filters) => {
    const params = new URLSearchParams(filters);
    return api.get(`/resources/filter?${params}`);
  }
};

import axiosInstance from './api';

export const productService = {
  getProducts: async (filters = {}) => {
    const params = new URLSearchParams();
    Object.keys(filters).forEach((key) => {
      if (filters[key] !== undefined && filters[key] !== null && filters[key] !== '') {
        params.append(key, filters[key]);
      }
    });
    return axiosInstance.get(`/products?${params.toString()}`);
  },

  getProductById: async (id) => {
    return axiosInstance.get(`/products/${id}`);
  },

  createProduct: async (formData) => {
    return axiosInstance.post('/products', formData);
  },

  updateProduct: async (id, formData) => {
    return axiosInstance.put(`/products/${id}`, formData);
  },

  deleteProduct: async (id) => {
    return axiosInstance.delete(`/products/${id}`);
  },

  toggleProductStatus: async (id) => {
    return axiosInstance.patch(`/products/status/${id}`);
  },

  toggleProductFeatured: async (id) => {
    return axiosInstance.patch(`/products/featured/${id}`);
  },

  // Wishlist integration APIs
  getWishlist: async () => {
    return axiosInstance.get('/wishlist');
  },

  addToWishlist: async (productId) => {
    return axiosInstance.post(`/wishlist/${productId}`);
  },

  removeFromWishlist: async (productId) => {
    return axiosInstance.delete(`/wishlist/${productId}`);
  },
};

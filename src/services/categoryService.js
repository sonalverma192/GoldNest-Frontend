import axiosInstance from './api';

export const categoryService = {
  getCategories: async (search = '', sort = '', page = 1, limit = 9) => {
    let url = `/categories?page=${page}&limit=${limit}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;
    if (sort) url += `&sort=${sort}`;
    
    return axiosInstance.get(url);
  },

  getCategoryById: async (id) => {
    return axiosInstance.get(`/categories/${id}`);
  },

  createCategory: async (formData) => {
    return axiosInstance.post('/categories', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  updateCategory: async (id, formData) => {
    return axiosInstance.put(`/categories/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  deleteCategory: async (id) => {
    return axiosInstance.delete(`/categories/${id}`);
  },

  toggleCategoryStatus: async (id) => {
    return axiosInstance.patch(`/categories/status/${id}`);
  },
};

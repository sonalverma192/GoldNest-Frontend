import axiosInstance from './api';

export const userService = {
  getUsers: async (search = '', role = '', isActive = '', page = 1) => {
    let url = `/users?page=${page}&limit=10`;
    if (search) url += `&search=${encodeURIComponent(search)}`;
    if (role) url += `&role=${role}`;
    if (isActive !== '') url += `&isActive=${isActive}`;
    return axiosInstance.get(url);
  },

  getUserById: async (id) => {
    return axiosInstance.get(`/users/${id}`);
  },

  toggleUserStatus: async (id) => {
    return axiosInstance.patch(`/users/status/${id}`);
  },

  deleteUser: async (id) => {
    return axiosInstance.delete(`/users/${id}`);
  },
};
export default userService;

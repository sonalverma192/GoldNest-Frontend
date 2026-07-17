import axiosInstance from './api';

export const notificationService = {
  getNotifications: async () => {
    return axiosInstance.get('/notifications');
  },

  getUnreadCount: async () => {
    return axiosInstance.get('/notifications/unread');
  },

  markAsRead: async (id) => {
    return axiosInstance.put(`/notifications/read/${id}`);
  },

  markAllAsRead: async () => {
    return axiosInstance.put('/notifications/read-all');
  },

  deleteNotification: async (id) => {
    return axiosInstance.delete(`/notifications/${id}`);
  },
};
export default notificationService;

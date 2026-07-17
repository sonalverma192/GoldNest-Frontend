import axiosInstance from './api';

export const orderService = {
  createOrder: async (orderData) => {
    return axiosInstance.post('/orders', orderData);
  },

  getOrders: async (status = '', search = '', page = 1, limit = 10) => {
    let url = `/orders?page=${page}&limit=${limit}`;
    if (status) url += `&status=${status}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;
    return axiosInstance.get(url);
  },

  getMyOrders: async () => {
    return axiosInstance.get('/orders/my-orders');
  },

  getOrderById: async (id) => {
    return axiosInstance.get(`/orders/${id}`);
  },

  confirmOrder: async (id) => {
    return axiosInstance.put(`/orders/confirm/${id}`);
  },

  rejectOrder: async (id) => {
    return axiosInstance.put(`/orders/reject/${id}`);
  },

  moveToInProgressOrder: async (id) => {
    return axiosInstance.put(`/orders/in-progress/${id}`);
  },

  completeOrder: async (id) => {
    return axiosInstance.put(`/orders/complete/${id}`);
  },

  updateOrderStatus: async (id, status) => {
    return axiosInstance.patch(`/orders/${id}/status`, { status });
  },

  deleteOrder: async (id) => {
    return axiosInstance.delete(`/orders/${id}`);
  },

  cancelOrder: async (id) => {
    return axiosInstance.put(`/orders/cancel/${id}`);
  },
};
export default orderService;

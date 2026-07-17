import React, { createContext, useState, useEffect, useCallback, useContext } from 'react';
import { orderService } from '../services/orderService';
import { AuthContext } from './AuthContext';
import { toast } from 'react-toastify';

export const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const { user } = useContext(AuthContext);

  const [orders, setOrders] = useState([]);
  const [myOrders, setMyOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  // Filters state (Admin view)
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    pages: 1,
    limit: 10,
  });

  const fetchOrders = useCallback(async () => {
    if (!user || user.role !== 'admin') {
      setOrders([]);
      return;
    }
    setLoading(true);
    try {
      const res = await orderService.getOrders(statusFilter, search, page, 10);
      if (res.success) {
        setOrders(res.data || []);
        if (res.pagination) {
          setPagination(res.pagination);
        }
      }
    } catch (error) {
      console.error('Failed to load orders:', error.message);
    } finally {
      setLoading(false);
    }
  }, [user, statusFilter, search, page]);

  const fetchMyOrders = useCallback(async () => {
    if (!user) {
      setMyOrders([]);
      return;
    }
    setLoading(true);
    try {
      const res = await orderService.getMyOrders();
      if (res.success) {
        setMyOrders(res.data || []);
      }
    } catch (error) {
      console.error('Failed to load personal orders:', error.message);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      if (user.role === 'admin') {
        fetchOrders();
      } else {
        fetchMyOrders();
      }
    } else {
      setOrders([]);
      setMyOrders([]);
    }
  }, [user, fetchOrders, fetchMyOrders]);

  const placeOrder = async (orderData) => {
    try {
      const res = await orderService.createOrder(orderData);
      if (res.success) {
        toast.success('Order placed successfully!');
        if (user.role === 'admin') {
          fetchOrders();
        } else {
          fetchMyOrders();
        }
        return { success: true, order: res.data };
      }
      throw new Error(res.message || 'Failed to place order');
    } catch (error) {
      toast.error(error.message || 'Failed to place order');
      return { success: false, message: error.message };
    }
  };

  const handleConfirmOrder = async (id) => {
    try {
      const res = await orderService.updateOrderStatus(id, 'confirmed');
      if (res.success) {
        toast.success('Order approved successfully');
        fetchOrders();
        return true;
      }
    } catch (error) {
      toast.error(error.message || 'Failed to approve order');
    }
    return false;
  };

  const handleRejectOrder = async (id) => {
    try {
      const res = await orderService.updateOrderStatus(id, 'rejected');
      if (res.success) {
        toast.success('Order rejected successfully');
        fetchOrders();
        return true;
      }
    } catch (error) {
      toast.error(error.message || 'Failed to reject order');
    }
    return false;
  };

  const handleInProgressOrder = async (id) => {
    try {
      const res = await orderService.updateOrderStatus(id, 'inProgress');
      if (res.success) {
        toast.success('Order status moved to In Progress');
        fetchOrders();
        return true;
      }
    } catch (error) {
      toast.error(error.message || 'Failed to move order status');
    }
    return false;
  };

  const handleCompleteOrder = async (id) => {
    try {
      const res = await orderService.updateOrderStatus(id, 'completed');
      if (res.success) {
        toast.success('Order completed successfully');
        fetchOrders();
        return true;
      }
    } catch (error) {
      toast.error(error.message || 'Failed to complete order');
    }
    return false;
  };

  const handleCancelOrder = async (id) => {
    try {
      const res = await orderService.cancelOrder(id);
      if (res.success) {
        toast.success('Order cancelled successfully');
        fetchMyOrders();
        return true;
      }
    } catch (error) {
      toast.error(error.message || 'Failed to cancel order');
    }
    return false;
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        myOrders,
        loading,
        pagination,
        page,
        setPage,
        statusFilter,
        setStatusFilter,
        search,
        setSearch,
        fetchOrders,
        fetchMyOrders,
        placeOrder,
        confirmOrder: handleConfirmOrder,
        rejectOrder: handleRejectOrder,
        moveToInProgressOrder: handleInProgressOrder,
        completeOrder: handleCompleteOrder,
        cancelOrder: handleCancelOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

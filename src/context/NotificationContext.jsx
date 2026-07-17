import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import { notificationService } from '../services/notificationService';
import { AuthContext } from './AuthContext';
import { toast } from 'react-toastify';

export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const { user } = useContext(AuthContext);

  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchNotifications = useCallback(async () => {
    if (!user) {
      setNotifications([]);
      setUnreadCount(0);
      return;
    }
    try {
      const res = await notificationService.getNotifications();
      if (res.success && res.data) {
        setNotifications(res.data);
        const unread = res.data.filter((n) => !n.isRead).length;
        setUnreadCount(unread);
      }
    } catch (error) {
      console.error('Failed to load notifications:', error.message);
    }
  }, [user]);

  useEffect(() => {
    fetchNotifications();

    // Check updates every 15 seconds to simulate real-time notification bell alerts
    let intervalId;
    if (user) {
      intervalId = setInterval(fetchNotifications, 15000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [user, fetchNotifications]);

  const markAsRead = async (id) => {
    // Optimistic UI updates
    setNotifications((prev) =>
      prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))
    );
    setUnreadCount((prev) => Math.max(0, prev - 1));

    try {
      await notificationService.markAsRead(id);
    } catch (error) {
      console.error('Failed to mark read:', error.message);
      fetchNotifications(); // rollback
    }
  };

  const markAllAsRead = async () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    setUnreadCount(0);

    try {
      await notificationService.markAllAsRead();
      toast.success('All notifications marked as read');
    } catch (error) {
      console.error('Failed to mark all read:', error.message);
      fetchNotifications(); // rollback
    }
  };

  const deleteNotification = async (id) => {
    setNotifications((prev) => prev.filter((n) => n._id !== id));
    
    try {
      const res = await notificationService.deleteNotification(id);
      if (res.success) {
        toast.success('Notification removed');
        fetchNotifications();
      }
    } catch (error) {
      console.error('Failed to delete notification:', error.message);
      fetchNotifications();
    }
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        loading,
        fetchNotifications,
        markAsRead,
        markAllAsRead,
        deleteNotification,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

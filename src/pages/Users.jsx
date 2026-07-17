import React, { useState, useEffect } from 'react';
import { userService } from '../services/userService';
import PageHeader from '../components/common/PageHeader';
import Loader from '../components/common/Loader';
import EmptyState from '../components/common/EmptyState';
import ConfirmationDialog from '../components/common/ConfirmationDialog';
import { FiUsers, FiSearch, FiTrash2, FiUserCheck, FiUserX, FiShield, FiCalendar } from 'react-icons/fi';
import { toast } from 'react-toastify';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    pages: 1,
    limit: 10,
  });

  // Action Dialog hooks
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [confirmLabel, setConfirmLabel] = useState('');
  const [confirmAction, setConfirmAction] = useState(null);
  const [targetId, setTargetId] = useState('');

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await userService.getUsers(search, roleFilter, statusFilter, page);
      if (res.success) {
        setUsers(res.data || []);
        if (res.pagination) {
          setPagination(res.pagination);
        }
      }
    } catch (error) {
      toast.error('Failed to load user list: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [search, roleFilter, statusFilter, page]);

  const triggerConfirmation = (id, label, actionFn) => {
    setTargetId(id);
    setConfirmLabel(label);
    setConfirmAction(() => actionFn);
    setIsConfirmOpen(true);
  };

  const handleExecuteAction = async () => {
    if (confirmAction && targetId) {
      try {
        const res = await confirmAction(targetId);
        if (res.success) {
          toast.success(res.message);
          fetchUsers();
        }
      } catch (error) {
        toast.error(error.message || 'Operation failed');
      } finally {
        setIsConfirmOpen(false);
        setConfirmAction(null);
        setTargetId('');
      }
    }
  };

  return (
    <div>
      {/* Page Header */}
      <PageHeader
        title="User Accounts Management"
        description="Verify active user credentials, adjust role permissions, or suspend access."
      />

      {/* Filters card */}
      <div className="glass-card p-4 mb-4 d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
        {/* Search */}
        <div className="input-group w-100" style={{ maxWidth: '340px' }}>
          <span className="input-group-text border-0" style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', color: '#94a3b8' }}>
            <FiSearch size={16} />
          </span>
          <input
            type="text"
            className="form-control form-input border-0"
            placeholder="Search by name, email or phone..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <div className="d-flex flex-wrap gap-2">
          {/* Role Filter */}
          <select
            className="form-select"
            value={roleFilter}
            onChange={(e) => {
              setRoleFilter(e.target.value);
              setPage(1);
            }}
            style={{ width: '140px' }}
          >
            <option value="">All Roles</option>
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </select>

          {/* Status Filter */}
          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            style={{ width: '140px' }}
          >
            <option value="">All Statuses</option>
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select>
        </div>
      </div>

      {/* Grid Content */}
      {loading ? (
        <Loader skeleton count={3} />
      ) : users.length === 0 ? (
        <EmptyState
          title="No Users Registered"
          description="Adjust search filters to view matching user credentials accounts."
          icon={<FiUsers size={48} className="text-secondary" />}
        />
      ) : (
        <div className="glass-card p-4">
          <div className="premium-table-container">
            <table className="premium-table">
              <thead>
                <tr>
                  <th>Avatar</th>
                  <th>Full Name</th>
                  <th>Email Address</th>
                  <th>Phone Number</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Registration Date</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((item) => (
                  <tr key={item._id} style={{ opacity: item.isActive ? 1 : 0.7 }}>
                    <td>
                      <img
                        src={item.profileImage || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80'}
                        alt="User Profile"
                        className="rounded-circle"
                        style={{ width: '32px', height: '32px', objectFit: 'cover' }}
                      />
                    </td>
                    <td className="font-weight-bold text-white">{item.fullName}</td>
                    <td>{item.email}</td>
                    <td style={{ fontSize: '0.85rem' }}>{item.phone}</td>
                    <td>
                      <span
                        className="badge"
                        style={{
                          backgroundColor: item.role === 'admin' ? 'rgba(239, 68, 68, 0.12)' : 'rgba(79, 70, 229, 0.12)',
                          color: item.role === 'admin' ? '#ef4444' : '#818cf8',
                          fontSize: '0.7rem',
                        }}
                      >
                        {item.role?.toUpperCase()}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`badge ${item.isActive ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'}`}
                        style={{ fontSize: '0.7rem' }}
                      >
                        {item.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="text-muted" style={{ fontSize: '0.8rem' }}>
                      {new Date(item.createdAt).toLocaleDateString()}
                    </td>
                    <td className="text-end">
                      <div className="d-flex justify-content-end gap-2">
                        {/* Toggle Active status */}
                        <button
                          onClick={() => triggerConfirmation(item._id, item.isActive ? 'deactivate' : 'activate', userService.toggleUserStatus)}
                          className="btn btn-sm btn-dark p-2 border-0"
                          style={{ backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '6px' }}
                          title={item.isActive ? 'Deactivate User' : 'Activate User'}
                        >
                          {item.isActive ? <FiUserX size={14} className="text-danger" /> : <FiUserCheck size={14} className="text-success" />}
                        </button>

                        {/* Delete User account */}
                        <button
                          onClick={() => triggerConfirmation(item._id, 'permanently delete', userService.deleteUser)}
                          className="btn btn-sm btn-danger p-2 border-0"
                          style={{ borderRadius: '6px' }}
                          title="Delete User"
                        >
                          <FiTrash2 size={14} className="text-white" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Confirmation dialog overlay */}
      <ConfirmationDialog
        isOpen={isConfirmOpen}
        onClose={() => {
          setIsConfirmOpen(false);
          setConfirmAction(null);
          setTargetId('');
        }}
        onConfirm={handleExecuteAction}
        title="Confirm User Account Action?"
        message={`Are you sure you want to ${confirmLabel} this user account? If deleted, all associated order history matches will also be lost.`}
      />
    </div>
  );
};

export default Users;

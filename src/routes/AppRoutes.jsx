import React, { lazy, Suspense, useContext } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import ProtectedRoute from '../components/common/ProtectedRoute';
import RoleBasedRoute from '../components/common/RoleBasedRoute';
import Loader from '../components/common/Loader';
import Layout from '../components/layout/NewLayout';
import { AuthContext } from '../context/AuthContext';

// Lazy loading route pages
const Login = lazy(() => import('../pages/Login'));
const Register = lazy(() => import('../pages/Register'));
const ForgotPassword = lazy(() => import('../pages/ForgotPassword'));
const ResetPassword = lazy(() => import('../pages/ResetPassword'));
const DashboardHome = lazy(() => import('../pages/NewDashboardHome'));
const UserHome = lazy(() => import('../pages/NewUserHome'));
const Categories = lazy(() => import('../pages/Categories'));
const Products = lazy(() => import('../pages/Products'));
const ProductDetails = lazy(() => import('../components/products/ProductDetails'));
const Orders = lazy(() => import('../pages/Orders'));
const OrderDetails = lazy(() => import('../pages/OrderDetails'));
const Wishlist = lazy(() => import('../pages/Wishlist'));
const Notifications = lazy(() => import('../pages/Notifications'));
const Profile = lazy(() => import('../pages/Profile'));
const Users = lazy(() => import('../pages/Users'));
const ErrorPage = lazy(() => import('../pages/ErrorPage'));
const Settings = lazy(() => import('../pages/Settings'));
const CategoryProducts = lazy(() => import('../pages/CategoryProducts'));
const OrderProduct = lazy(() => import('../pages/OrderProduct'));

// Helper component to redirect root pathway users to matching dashboard by role
const RootRedirect = () => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <Loader fullPage />;
  if (!user) return <Navigate to="/login" replace />;
  return user.role === 'admin'
    ? <Navigate to="/admin/dashboard" replace />
    : <Navigate to="/dashboard" replace />;
};

const AppRoutes = () => {
  const location = useLocation();
  return (
    <Suspense fallback={<Loader fullPage />}>
      <Routes>
        {/* Public Authentication Pathways */}
        <Route path="/login" element={<Login key={location.key} />} />
        <Route path="/register" element={<Register key={location.key} />} />
        <Route path="/signup" element={<Register key={location.key} />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        {/* Root Redirect handler */}
        <Route path="/" element={<RootRedirect />} />

        {/* ======================================================== */}
        {/* ADMIN INTERFACE PANELS (Role restricted to 'admin')      */}
        {/* ======================================================== */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['admin']}>
                <Layout>
                  <DashboardHome />
                </Layout>
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/categories"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['admin']}>
                <Layout>
                  <Categories />
                </Layout>
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/products"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['admin']}>
                <Layout>
                  <Products />
                </Layout>
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/category/:categoryId/products"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['admin']}>
                <Layout>
                  <CategoryProducts />
                </Layout>
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/orders"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['admin']}>
                <Layout>
                  <Orders />
                </Layout>
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/orders/:id"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['admin']}>
                <Layout>
                  <OrderDetails />
                </Layout>
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['admin']}>
                <Layout>
                  <Users />
                </Layout>
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/notifications"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['admin']}>
                <Layout>
                  <Notifications />
                </Layout>
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/profile"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['admin']}>
                <Layout>
                  <Profile />
                </Layout>
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['admin']}>
                <Layout>
                  <Settings />
                </Layout>
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />

        {/* ======================================================== */}
        {/* USER INTERFACE PANELS (Role restricted to 'user')       */}
        {/* ======================================================== */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['user']}>
                <Layout>
                  <UserHome />
                </Layout>
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/categories"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['user']}>
                <Layout>
                  <Categories />
                </Layout>
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/products"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['user']}>
                <Layout>
                  <Products />
                </Layout>
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/category/:categoryId/products"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['user']}>
                <Layout>
                  <CategoryProducts />
                </Layout>
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        {/* Supporting both product details layouts */}
        <Route
          path="/product/:id"
          element={
            <Layout>
              <ProductDetails />
            </Layout>
          }
        />
        <Route
          path="/products/:id"
          element={
            <Layout>
              <ProductDetails />
            </Layout>
          }
        />
        <Route
          path="/products/:id/order"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['user']}>
                <Layout>
                  <OrderProduct />
                </Layout>
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/wishlist"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['user']}>
                <Layout>
                  <Wishlist />
                </Layout>
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['user']}>
                <Layout>
                  <Orders />
                </Layout>
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders/:id"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['user']}>
                <Layout>
                  <OrderDetails />
                </Layout>
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['user']}>
                <Layout>
                  <Notifications />
                </Layout>
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['user']}>
                <Layout>
                  <Profile />
                </Layout>
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/unauthorized"
          element={
            <ProtectedRoute>
              <Layout>
                <ErrorPage code={403} />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* 404 Fallback page redirection */}
        <Route
          path="*"
          element={
            <ProtectedRoute>
              <Layout>
                <ErrorPage code={404} />
              </Layout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;

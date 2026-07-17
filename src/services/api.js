import axios from 'axios';

// Create configured Axios instance
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 15000,
});
console.log("API URL:", import.meta.env.VITE_API_URL);

// Request Interceptor: Inject JWT token into headers
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Handle API data or catch runtime validation errors
axiosInstance.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const customError = {
      message: 'Something went wrong',
      status: error.response?.status,
      errors: error.response?.data?.errors || null,
    };

    if (error.response) {
      customError.message = error.response.data?.message || error.response.statusText;

      // Auto logout trigger on unauthorized requests (401 status)
      if (error.response.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('user');
        window.dispatchEvent(new Event('auth_failure')); // Trigger custom event for context listener
      }
    } else if (error.request) {
      customError.message = 'API Server is unreachable. Please verify backend state and network connectivity.';
    } else {
      customError.message = error.message;
    }

    return Promise.reject(customError);
  }
);

// Wrapper mapping matching previous fetch configurations
export const api = {
  get: (endpoint) => axiosInstance.get(endpoint),
  post: (endpoint, body, isMultipart = false) => {
    const headers = isMultipart ? { 'Content-Type': 'multipart/form-data' } : {};
    return axiosInstance.post(endpoint, body, { headers });
  },
  put: (endpoint, body, isMultipart = false) => {
    const headers = isMultipart ? { 'Content-Type': 'multipart/form-data' } : {};
    return axiosInstance.put(endpoint, body, { headers });
  },
  patch: (endpoint, body) => axiosInstance.patch(endpoint, body),
  delete: (endpoint) => axiosInstance.delete(endpoint),
  axiosInstance,
};

export default axiosInstance;
// Make sure imports resolve correctly

import axiosInstance from './api';

export const reportService = {
  exportCSV: async (type) => {
    try {
      const response = await axiosInstance.get(`/reports/export?type=${type}`, {
        responseType: 'blob',
      });
      // Create a simulated click download to transfer the Blob file securely
      const blob = new Blob([response], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${type}_report_${new Date().toISOString().slice(0, 10)}.csv`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      return { success: true };
    } catch (error) {
      console.error('Failed to download report csv:', error.message);
      throw error;
    }
  },
};
export default reportService;

import React, { createContext, useState, useEffect, useCallback } from 'react';
import { categoryService } from '../services/categoryService';
import { toast } from 'react-toastify';

export const CategoryContext = createContext();

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters and Pagination states
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    pages: 1,
    limit: 9,
  });

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    try {
      const res = await categoryService.getCategories(search, sort, page, 9);
      if (res.success) {
        setCategories(res.data || []);
        if (res.pagination) {
          setPagination(res.pagination);
        }
      }
    } catch (error) {
      console.error('Failed to load categories context:', error.message);
      toast.error(error.message || 'Error fetching categories list');
    } finally {
      setLoading(false);
    }
  }, [search, sort, page]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const handleSearchChange = (val) => {
    setSearch(val);
    setPage(1); // Reset page to 1 on search change
  };

  const handleSortChange = (val) => {
    setSort(val);
    setPage(1);
  };

  const handlePageChange = (pageNum) => {
    setPage(pageNum);
  };

  return (
    <CategoryContext.Provider
      value={{
        categories,
        loading,
        search,
        sort,
        page,
        pagination,
        fetchCategories,
        handleSearchChange,
        handleSortChange,
        handlePageChange,
      }}
    >
      {children}
    </CategoryContext.Provider>
  );
};

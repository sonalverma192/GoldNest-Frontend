import React, { createContext, useState, useEffect, useCallback, useContext } from 'react';
import { productService } from '../services/productService';
import { AuthContext } from './AuthContext';
import { toast } from 'react-toastify';

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const { user } = useContext(AuthContext);

  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minWeight, setMinWeight] = useState('');
  const [maxWeight, setMaxWeight] = useState('');
  const [isAvailable, setIsAvailable] = useState('');
  const [isFeatured, setIsFeatured] = useState('');
  const [sort, setSort] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    pages: 1,
    limit: 10,
  });

  // Wishlist States
  const [wishlist, setWishlist] = useState([]);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await productService.getProducts({
        category,
        search,
        minPrice,
        maxPrice,
        minWeight,
        maxWeight,
        isAvailable,
        isFeatured,
        sort,
        page,
        limit: 10,
      });

      if (res.success) {
        setProducts(res.data || []);
        if (res.pagination) {
          setPagination(res.pagination);
        }
      }
    } catch (error) {
      console.error('Failed to load products list:', error.message);
    } finally {
      setLoading(false);
    }
  }, [category, search, minPrice, maxPrice, minWeight, maxWeight, isAvailable, isFeatured, sort, page]);

  const fetchWishlist = useCallback(async () => {
    if (!user) {
      setWishlist([]);
      return;
    }
    setWishlistLoading(true);
    try {
      const res = await productService.getWishlist();
      if (res.success) {
        setWishlist(res.data || []);
      }
    } catch (error) {
      console.error('Failed to load wishlist:', error.message);
    } finally {
      setWishlistLoading(false);
    }
  }, [user]);

  const toggleWishlist = async (productId) => {
    if (!user) {
      toast.warning('Please login to modify your wishlist');
      return;
    }

    const isFav = wishlist.some((item) => item._id === productId);

    // Optimistic UI updates
    if (isFav) {
      setWishlist((prev) => prev.filter((item) => item._id !== productId));
    } else {
      // Find the product in products list to append
      const prod = products.find((p) => p._id === productId);
      if (prod) {
        setWishlist((prev) => [...prev, prod]);
      }
    }

    try {
      if (isFav) {
        const res = await productService.removeFromWishlist(productId);
        if (res.success) {
          toast.success('Removed from wishlist');
        }
      } else {
        const res = await productService.addToWishlist(productId);
        if (res.success) {
          toast.success('Added to wishlist');
        }
      }
      fetchWishlist();
    } catch (error) {
      toast.error(error.message || 'Failed to modify wishlist');
      fetchWishlist(); // Rollback optimistic update
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const resetFilters = () => {
    setSearch('');
    setCategory('');
    setMinPrice('');
    setMaxPrice('');
    setMinWeight('');
    setMaxWeight('');
    setIsAvailable('');
    setIsFeatured('');
    setSort('');
    setPage(1);
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        selectedProduct,
        setSelectedProduct,
        loading,
        search,
        setSearch,
        category,
        setCategory,
        minPrice,
        setMinPrice,
        maxPrice,
        setMaxPrice,
        minWeight,
        setMinWeight,
        maxWeight,
        setMaxWeight,
        isAvailable,
        setIsAvailable,
        isFeatured,
        setIsFeatured,
        sort,
        setSort,
        page,
        setPage,
        pagination,
        fetchProducts,
        resetFilters,

        // Wishlist states
        wishlist,
        wishlistLoading,
        toggleWishlist,
        fetchWishlist,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

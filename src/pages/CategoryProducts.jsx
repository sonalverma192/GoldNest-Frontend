import React, { useState, useEffect, useCallback, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ProductContext } from '../context/ProductContext';
import { productService } from '../services/productService';
import { categoryService } from '../services/categoryService';
import PageHeader from '../components/common/PageHeader';
import ProductCard from '../components/products/ProductCard';
import ProductGrid from '../components/products/ProductGrid';
import ProductSearch from '../components/products/ProductSearch';
import ProductSort from '../components/products/ProductSort';
import ProductPagination from '../components/products/ProductPagination';
import ProductSkeleton from '../components/products/ProductSkeleton';
import EmptyState from '../components/common/EmptyState';
import ErrorPage from './ErrorPage';
import ProductModal from '../components/products/ProductModal';
import EditProductModal from '../components/products/EditProductModal';
import DeleteProductModal from '../components/products/DeleteProductModal';
import ManageProductsModal from '../components/products/ManageProductsModal';
import Loader from '../components/common/Loader';
import { FiPlus, FiGrid, FiFilter, FiRefreshCw } from 'react-icons/fi';
import { toast } from 'react-toastify';

const CategoryProducts = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const { wishlist, toggleWishlist } = useContext(ProductContext);
  const isAdmin = user?.role === 'admin';

  // Category and products state
  const [categoryDetail, setCategoryDetail] = useState(null);
  const [products, setProducts] = useState([]);
  const [categoryLoading, setCategoryLoading] = useState(true);
  const [productsLoading, setProductsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters State
  const [search, setSearch] = useState('');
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

  // Admin Modals
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isManageOpen, setIsManageOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  // Fetch Category Details
  useEffect(() => {
    const fetchCategory = async () => {
      setCategoryLoading(true);
      setError(null);
      try {
        const res = await categoryService.getCategoryById(categoryId);
        if (res.success && res.data) {
          setCategoryDetail(res.data);
        } else {
          setError({ status: 404, message: 'Category not found' });
        }
      } catch (err) {
        setError({
          status: err.status || 404,
          message: err.message || 'Category not found'
        });
      } finally {
        setCategoryLoading(false);
      }
    };
    fetchCategory();
  }, [categoryId]);

  // Fetch Products under Category
  const fetchProducts = useCallback(async () => {
    setProductsLoading(true);
    try {
      const res = await productService.getProducts({
        category: categoryId,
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
    } catch (err) {
      console.error('Failed to load products for category:', err.message);
    } finally {
      setProductsLoading(false);
    }
  }, [categoryId, search, minPrice, maxPrice, minWeight, maxWeight, isAvailable, isFeatured, sort, page]);

  useEffect(() => {
    if (categoryDetail) {
      fetchProducts();
    }
  }, [categoryDetail, fetchProducts]);

  // Filters Reset
  const resetFilters = () => {
    setSearch('');
    setMinPrice('');
    setMaxPrice('');
    setMinWeight('');
    setMaxWeight('');
    setIsAvailable('');
    setIsFeatured('');
    setSort('');
    setPage(1);
  };

  // Specs click
  const handleViewDetails = (id) => {
    navigate(`/products/${id}`);
  };

  // Order click
  const handleOrderNow = (prod) => {
    navigate(`/products/${prod._id}/order`);
  };

  // Admin Actions
  const handleCreateClick = () => {
    setSelectedProduct(null);
    setIsAddOpen(true);
  };

  const handleEditClick = (prod) => {
    setSelectedProduct(prod);
    setIsEditOpen(true);
  };

  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setIsDeleteOpen(true);
  };

  const handleToggleStatus = async (prod) => {
    try {
      const res = await productService.toggleProductStatus(prod._id);
      if (res.success) {
        toast.success(res.message);
        fetchProducts();
      }
    } catch (err) {
      toast.error(err.message || 'Failed to toggle product status');
    }
  };

  const handleToggleFeatured = async (prod) => {
    try {
      const res = await productService.toggleProductFeatured(prod._id);
      if (res.success) {
        toast.success(res.message);
        fetchProducts();
      }
    } catch (err) {
      toast.error(err.message || 'Failed to toggle featured status');
    }
  };

  // Handle Invalid/Not Found State
  if (error) {
    return <ErrorPage code={error.status} message={error.message} />;
  }

  // Handle Initial Loading state
  if (categoryLoading && !categoryDetail) {
    return <Loader fullPage />;
  }

  const customBreadcrumbs = [
    { label: 'Home', to: user?.role === 'admin' ? '/admin/dashboard' : '/dashboard' },
    { label: 'Categories', to: user?.role === 'admin' ? '/admin/categories' : '/categories' },
    { label: categoryDetail?.name || 'Category' }
  ];

  return (
    <div>
      {/* Page Header with custom Breadcrumbs override */}
      <PageHeader
        title={categoryDetail?.name || 'Products Listing'}
        description={`Browse items in ${categoryDetail?.name || 'this category'}`}
        customBreadcrumbs={customBreadcrumbs}
        action={
          isAdmin && (
            <div className="d-flex gap-2">
              <button
                onClick={() => setIsManageOpen(true)}
                className="btn btn-outline-secondary px-4 py-2.5 d-flex align-items-center gap-2 text-white border-secondary"
                style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
              >
                <span>Manage Products</span>
              </button>
              <button
                onClick={handleCreateClick}
                className="btn btn-gradient d-flex align-items-center gap-2 px-4 py-2.5"
              >
                <FiPlus size={16} />
                <span>Add Product</span>
              </button>
            </div>
          )
        }
      />

      {/* Category Banner Showcase */}
      {categoryDetail && (
        <div 
          className="position-relative overflow-hidden rounded-3 mb-4 d-flex align-items-center"
          style={{
            height: '240px',
            backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.6), rgba(15, 23, 42, 0.85)), url(${categoryDetail.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            boxShadow: 'var(--shadow-premium)'
          }}
        >
          <div className="p-4 p-sm-5 text-white position-relative z-index-2 w-100">
            <span className="badge rounded-pill mb-2.5" style={{ backgroundColor: 'rgba(6, 182, 212, 0.15)', color: '#06b6d4', border: '1px solid rgba(6, 182, 212, 0.3)', fontSize: '0.8rem' }}>
              CATEGORY CATALOG &bull; {pagination.total || 0} {pagination.total === 1 ? 'Product' : 'Products'}
            </span>
            <h1 className="display-6 font-weight-bold m-0 text-white" style={{ fontWeight: 800 }}>
              {categoryDetail.name}
            </h1>
            <p className="text-secondary mt-2 mb-0" style={{ maxWidth: '600px', fontSize: '0.92rem', lineHeight: 1.5 }}>
              {categoryDetail.description}
            </p>
          </div>
        </div>
      )}

      {/* Local filters panel (without Category selector) */}
      <div className="glass-card p-4 mb-4">
        <div className="d-flex align-items-center gap-2 mb-3">
          <FiFilter size={18} className="text-primary" />
          <h6 className="m-0 text-white font-weight-bold" style={{ fontWeight: 700 }}>
            Filters Options
          </h6>
        </div>

        <div className="row g-3">
          {/* Price Range */}
          <div className="col-12 col-sm-6 col-md-4">
            <label className="form-label text-secondary" style={{ fontSize: '0.8rem' }}>
              Price Range ($)
            </label>
            <div className="d-flex align-items-center gap-2">
              <input
                type="number"
                className="form-control form-input border-0"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                style={{ fontSize: '0.85rem' }}
              />
              <span className="text-secondary">-</span>
              <input
                type="number"
                className="form-control form-input border-0"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                style={{ fontSize: '0.85rem' }}
              />
            </div>
          </div>

          {/* Weight Range */}
          <div className="col-12 col-sm-6 col-md-4">
            <label className="form-label text-secondary" style={{ fontSize: '0.8rem' }}>
              Weight Range (g)
            </label>
            <div className="d-flex align-items-center gap-2">
              <input
                type="number"
                className="form-control form-input border-0"
                placeholder="Min"
                value={minWeight}
                onChange={(e) => setMinWeight(e.target.value)}
                style={{ fontSize: '0.85rem' }}
              />
              <span className="text-secondary">-</span>
              <input
                type="number"
                className="form-control form-input border-0"
                placeholder="Max"
                value={maxWeight}
                onChange={(e) => setMaxWeight(e.target.value)}
                style={{ fontSize: '0.85rem' }}
              />
            </div>
          </div>

          {/* Availability / Featured filters checkboxes and reset */}
          <div className="col-12 col-md-4 d-flex flex-column justify-content-end gap-2" style={{ minHeight: '58px' }}>
            <div className="d-flex gap-3 align-items-center mb-1">
              <label className="d-flex align-items-center text-secondary cursor-pointer" style={{ fontSize: '0.82rem', userSelect: 'none' }}>
                <input
                  type="checkbox"
                  checked={isAvailable === 'true'}
                  onChange={(e) => setIsAvailable(e.target.checked ? 'true' : '')}
                  style={{
                    width: '16px',
                    height: '16px',
                    marginRight: '6px',
                    accentColor: '#4f46e5'
                  }}
                />
                In Stock Only
              </label>

              <label className="d-flex align-items-center text-secondary cursor-pointer" style={{ fontSize: '0.82rem', userSelect: 'none' }}>
                <input
                  type="checkbox"
                  checked={isFeatured === 'true'}
                  onChange={(e) => setIsFeatured(e.target.checked ? 'true' : '')}
                  style={{
                    width: '16px',
                    height: '16px',
                    marginRight: '6px',
                    accentColor: '#4f46e5'
                  }}
                />
                Featured Only
              </label>
            </div>

            <button
              onClick={resetFilters}
              className="btn btn-outline-secondary border-0 py-1.5 px-3 d-flex align-items-center justify-content-center gap-1.5 text-white w-100"
              style={{ backgroundColor: 'rgba(255,255,255,0.03)', fontSize: '0.8rem' }}
            >
              <FiRefreshCw size={12} />
              <span>Reset Filters</span>
            </button>
          </div>
        </div>
      </div>

      {/* Search & Sort Panel */}
      <div className="glass-card p-4 mb-4 d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
        <ProductSearch value={search} onChange={setSearch} />
        <ProductSort value={sort} onChange={setSort} />
      </div>

      {/* Grid Content listing */}
      {productsLoading ? (
        <ProductSkeleton count={8} />
      ) : products.length === 0 ? (
        <EmptyState
          title="No Products Found"
          description="No products available in this category."
          icon={<FiGrid size={48} className="text-secondary" />}
        />
      ) : (
        <>
          <ProductGrid>
            {products.map((product) => {
              const isFav = wishlist.some((item) => item._id === product._id);
              return (
                <ProductCard
                  key={product._id}
                  product={product}
                  isAdmin={isAdmin}
                  isFav={isFav}
                  onFavToggle={toggleWishlist}
                  onEdit={handleEditClick}
                  onDelete={handleDeleteClick}
                  onToggleStatus={handleToggleStatus}
                  onToggleFeatured={handleToggleFeatured}
                  onViewDetails={handleViewDetails}
                  onOrderNow={handleOrderNow}
                />
              );
            })}
          </ProductGrid>

          {/* Pagination Controls */}
          <ProductPagination pagination={pagination} onPageChange={setPage} />
        </>
      )}

      {/* Add product Modal overlay (admin only) */}
      {isAdmin && (
        <ProductModal
          isOpen={isAddOpen}
          onClose={() => {
            setIsAddOpen(false);
            setSelectedProduct(null);
          }}
          onRefresh={fetchProducts}
        />
      )}

      {/* Edit product Modal overlay (admin only) */}
      {isAdmin && (
        <EditProductModal
          isOpen={isEditOpen}
          onClose={() => {
            setIsEditOpen(false);
            setSelectedProduct(null);
          }}
          onRefresh={fetchProducts}
          product={selectedProduct}
        />
      )}

      {/* Delete Product Modal overlay (admin only) */}
      {isAdmin && (
        <DeleteProductModal
          isOpen={isDeleteOpen}
          onClose={() => {
            setIsDeleteOpen(false);
            setDeleteId(null);
          }}
          onRefresh={fetchProducts}
          productId={deleteId}
          product={products.find((p) => p._id === deleteId)}
        />
      )}

      {/* Manage Products Modal overlay (admin only) */}
      {isAdmin && (
        <ManageProductsModal
          isOpen={isManageOpen}
          onClose={() => setIsManageOpen(false)}
          onRefresh={fetchProducts}
          products={products}
        />
      )}
    </div>
  );
};

export default CategoryProducts;

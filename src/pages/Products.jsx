import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ProductContext } from '../context/ProductContext';
import { productService } from '../services/productService';
import PageHeader from '../components/common/PageHeader';
import ProductCard from '../components/products/ProductCard';
import ProductGrid from '../components/products/ProductGrid';
import ProductSearch from '../components/products/ProductSearch';
import ProductFilter from '../components/products/ProductFilter';
import ProductSort from '../components/products/ProductSort';
import ProductPagination from '../components/products/ProductPagination';
import ProductSkeleton from '../components/products/ProductSkeleton';
import EmptyState from '../components/common/EmptyState';
import ProductModal from '../components/products/ProductModal';
import EditProductModal from '../components/products/EditProductModal';
import DeleteProductModal from '../components/products/DeleteProductModal';
import ManageProductsModal from '../components/products/ManageProductsModal';
import { FiPlus, FiGrid } from 'react-icons/fi';
import { toast } from 'react-toastify';

const Products = () => {
  const { user } = useContext(AuthContext);
  const {
    products,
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
    wishlist,
    toggleWishlist,
  } = useContext(ProductContext);

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isAdmin = user?.role === 'admin';

  // Modal open states
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isManageOpen, setIsManageOpen] = useState(false);
  
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  // Sync category filter from URL params if present (e.g. redirected from category card click!)
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setCategory(categoryParam);
    }
  }, [searchParams, setCategory]);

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
    } catch (error) {
      toast.error(error.message || 'Failed to toggle product status');
    }
  };

  const handleToggleFeatured = async (prod) => {
    try {
      const res = await productService.toggleProductFeatured(prod._id);
      if (res.success) {
        toast.success(res.message);
        fetchProducts();
      }
    } catch (error) {
      toast.error(error.message || 'Failed to toggle featured status');
    }
  };

  const handleViewDetails = (id) => {
    navigate(`/products/${id}`);
  };

  const handleOrderNow = (prod) => {
    navigate(`/products/${prod._id}/order`);
  };

  return (
    <div>
      {/* Page Header */}
      <PageHeader
        title="Products Catalog"
        description="Search item listings, filter attributes and weights ranges."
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

      {/* Advanced Filters Card */}
      <ProductFilter
        categoryVal={category}
        setCategoryVal={setCategory}
        minPriceVal={minPrice}
        setMinPriceVal={setMinPrice}
        maxPriceVal={maxPrice}
        setMaxPriceVal={setMaxPrice}
        minWeightVal={minWeight}
        setMinWeightVal={setMinWeight}
        maxWeightVal={maxWeight}
        setMaxWeightVal={setMaxWeight}
        isAvailableVal={isAvailable}
        setIsAvailableVal={setIsAvailable}
        isFeaturedVal={isFeatured}
        setIsFeaturedVal={setIsFeatured}
        onReset={resetFilters}
      />

      {/* Search & Sort Panel */}
      <div className="glass-card p-4 mb-4 d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
        <ProductSearch value={search} onChange={setSearch} />
        <ProductSort value={sort} onChange={setSort} />
      </div>

      {/* Grid Content */}
      {loading ? (
        <ProductSkeleton count={8} />
      ) : products.length === 0 ? (
        <EmptyState
          title="No Products Found"
          description="Adjust your search filters or range parameters to find products."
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

          {/* Pagination */}
          <ProductPagination pagination={pagination} onPageChange={setPage} />
        </>
      )}

      {/* Add product Modal overlay */}
      <ProductModal
        isOpen={isAddOpen}
        onClose={() => {
          setIsAddOpen(false);
          setSelectedProduct(null);
        }}
        onRefresh={fetchProducts}
      />

      {/* Edit product Modal overlay */}
      <EditProductModal
        isOpen={isEditOpen}
        onClose={() => {
          setIsEditOpen(false);
          setSelectedProduct(null);
        }}
        onRefresh={fetchProducts}
        product={selectedProduct}
      />

      {/* Delete Product Modal overlay */}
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

      <ManageProductsModal
        isOpen={isManageOpen}
        onClose={() => setIsManageOpen(false)}
        onRefresh={fetchProducts}
        products={products}
      />
    </div>
  );
};

export default Products;

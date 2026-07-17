import React, { useContext } from 'react';
import { CategoryContext } from '../../context/CategoryContext';
import { FiFilter, FiRefreshCw } from 'react-icons/fi';

const ProductFilter = ({
  categoryVal,
  setCategoryVal,
  minPriceVal,
  setMinPriceVal,
  maxPriceVal,
  setMaxPriceVal,
  minWeightVal,
  setMinWeightVal,
  maxWeightVal,
  setMaxWeightVal,
  isAvailableVal,
  setIsAvailableVal,
  isFeaturedVal,
  setIsFeaturedVal,
  onReset,
}) => {
  const { categories } = useContext(CategoryContext);

  return (
    <div className="glass-card p-4 mb-4">
      <div className="d-flex align-items-center gap-2 mb-3">
        <FiFilter size={18} className="text-primary" />
        <h6 className="m-0 text-white font-weight-bold" style={{ fontWeight: 700 }}>
          Filters Options
        </h6>
      </div>

      <div className="row g-3">
        {/* Category Filter */}
        <div className="col-12 col-sm-6 col-md-3">
          <label className="form-label text-secondary" style={{ fontSize: '0.8rem' }}>
            Category
          </label>
          <select
            className="form-select"
            value={categoryVal}
            onChange={(e) => setCategoryVal(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Price Range */}
        <div className="col-12 col-sm-6 col-md-3">
          <label className="form-label text-secondary" style={{ fontSize: '0.8rem' }}>
            Price Range ($)
          </label>
          <div className="d-flex align-items-center gap-2">
            <input
              type="number"
              className="form-control form-input border-0"
              placeholder="Min"
              value={minPriceVal}
              onChange={(e) => setMinPriceVal(e.target.value)}
              style={{ fontSize: '0.85rem' }}
            />
            <span className="text-secondary">-</span>
            <input
              type="number"
              className="form-control form-input border-0"
              placeholder="Max"
              value={maxPriceVal}
              onChange={(e) => setMaxPriceVal(e.target.value)}
              style={{ fontSize: '0.85rem' }}
            />
          </div>
        </div>

        {/* Weight Range */}
        <div className="col-12 col-sm-6 col-md-3">
          <label className="form-label text-secondary" style={{ fontSize: '0.8rem' }}>
            Weight Range (g)
          </label>
          <div className="d-flex align-items-center gap-2">
            <input
              type="number"
              className="form-control form-input border-0"
              placeholder="Min"
              value={minWeightVal}
              onChange={(e) => setMinWeightVal(e.target.value)}
              style={{ fontSize: '0.85rem' }}
            />
            <span className="text-secondary">-</span>
            <input
              type="number"
              className="form-control form-input border-0"
              placeholder="Max"
              value={maxWeightVal}
              onChange={(e) => setMaxWeightVal(e.target.value)}
              style={{ fontSize: '0.85rem' }}
            />
          </div>
        </div>

        {/* Availability / Featured filters */}
        <div className="col-12 col-sm-6 col-md-3 d-flex flex-column justify-content-end gap-2" style={{ minHeight: '58px' }}>
          <div className="d-flex gap-3 align-items-center mb-1">
            <label className="d-flex align-items-center text-secondary cursor-pointer" style={{ fontSize: '0.82rem', userSelect: 'none' }}>
              <input
                type="checkbox"
                checked={isAvailableVal === 'true'}
                onChange={(e) => setIsAvailableVal(e.target.checked ? 'true' : '')}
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
                checked={isFeaturedVal === 'true'}
                onChange={(e) => setIsFeaturedVal(e.target.checked ? 'true' : '')}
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

          {/* Reset Filters */}
          <button
            onClick={onReset}
            className="btn btn-outline-secondary border-0 py-1 px-3 d-flex align-items-center justify-content-center gap-1.5 text-white w-100"
            style={{ backgroundColor: 'rgba(255,255,255,0.03)', fontSize: '0.8rem' }}
          >
            <FiRefreshCw size={12} />
            <span>Reset Filters</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductFilter;

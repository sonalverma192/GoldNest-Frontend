import React from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const ProductPagination = ({ pagination, onPageChange }) => {
  const { page, pages } = pagination;

  if (pages <= 1) return null;

  const pageNumbers = [];
  for (let i = 1; i <= pages; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="d-flex justify-content-center align-items-center gap-2 mt-5">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="btn btn-dark py-1.5 px-3 border-0"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.03)',
          color: '#94a3b8',
          fontSize: '0.85rem',
          fontWeight: 600,
          borderRadius: '6px',
        }}
      >
        Previous
      </button>

      {pageNumbers.map((num) => (
        <button
          key={num}
          onClick={() => onPageChange(num)}
          className={`btn border-0 py-1.5 px-3 ${page === num ? 'btn-primary' : 'btn-dark'}`}
          style={{
            backgroundColor: page === num ? '#4f46e5' : 'rgba(255, 255, 255, 0.03)',
            color: page === num ? '#fff' : '#94a3b8',
            fontSize: '0.85rem',
            fontWeight: 600,
            borderRadius: '6px',
          }}
        >
          {num}
        </button>
      ))}

      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === pages}
        className="btn btn-dark py-1.5 px-3 border-0"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.03)',
          color: '#94a3b8',
          fontSize: '0.85rem',
          fontWeight: 600,
          borderRadius: '6px',
        }}
      >
        Next
      </button>
    </div>
  );
};

export default ProductPagination;

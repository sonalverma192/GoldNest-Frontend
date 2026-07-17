import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiZoomIn, FiZoomOut, FiMaximize, FiMinimize, FiX, FiMove } from 'react-icons/fi';

const ImageViewer = ({ isOpen, onClose, imageUrl, productName }) => {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const viewerRef = useRef(null);

  // Keyboard ESC Key Support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  // Reset values when modal state updates
  useEffect(() => {
    if (!isOpen) {
      setScale(1);
      setPosition({ x: 0, y: 0 });
    }
  }, [isOpen]);

  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.3, 3));
  };

  const handleZoomOut = () => {
    setScale((prev) => {
      const next = Math.max(prev - 0.3, 1);
      if (next === 1) {
        setPosition({ x: 0, y: 0 });
      }
      return next;
    });
  };

  const handleReset = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  // Mouse drag handler routines
  const handleMouseDown = (e) => {
    if (scale <= 1) return;
    setIsDragging(true);
    dragStart.current = { x: e.clientX - position.x, y: e.clientY - position.y };
  };

  const handleMouseMove = (e) => {
    if (!isDragging || scale <= 1) return;
    e.preventDefault();
    setPosition({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch drag handler routines for mobile screens
  const handleTouchStart = (e) => {
    if (scale <= 1) return;
    if (e.touches.length === 1) {
      setIsDragging(true);
      const touch = e.touches[0];
      dragStart.current = { x: touch.clientX - position.x, y: touch.clientY - position.y };
    }
  };

  const handleTouchMove = (e) => {
    if (!isDragging || scale <= 1) return;
    if (e.touches.length === 1) {
      e.preventDefault();
      const touch = e.touches[0];
      setPosition({
        x: touch.clientX - dragStart.current.x,
        y: touch.clientY - dragStart.current.y,
      });
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  // Mouse wheel zoom triggers
  const handleWheel = (e) => {
    e.preventDefault();
    const zoomStrength = 0.15;
    if (e.deltaY < 0) {
      // scroll up: zoom in
      setScale((prev) => Math.min(prev + zoomStrength, 3));
    } else {
      // scroll down: zoom out
      setScale((prev) => {
        const next = Math.max(prev - zoomStrength, 1);
        if (next === 1) {
          setPosition({ x: 0, y: 0 });
        }
        return next;
      });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center px-3"
          style={{ zIndex: 1200 }}
        >
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="position-absolute w-100 h-100 top-0 start-0"
            style={{ backgroundColor: 'var(--modal-overlay)', backdropFilter: 'blur(10px)' }}
          />

          {/* Modal box container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="position-relative glass-card d-flex flex-column"
            style={{
              width: '90%',
              maxWidth: '750px',
              height: '75vh',
              backgroundColor: 'var(--modal-bg)',
              border: '1px solid var(--border-light)',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              overflow: 'hidden',
            }}
          >
            {/* Header bar controls */}
            <div
              className="d-flex justify-content-between align-items-center px-4 py-3"
              style={{
                borderBottom: '1px solid var(--border-light)',
                backgroundColor: 'var(--bg-primary)',
              }}
            >
              <div>
                <h6 className="m-0 text-white font-weight-bold">{productName}</h6>
                <span className="text-muted" style={{ fontSize: '0.72rem' }}>
                  {scale > 1 
                    ? 'Drag to pan / Use mouse wheel to adjust zoom' 
                    : 'Pinch/Drag or Zoom in to explore fine details'}
                </span>
              </div>

              {/* Action buttons */}
              <div className="d-flex align-items-center gap-2">
                <button
                  onClick={handleZoomIn}
                  className="btn btn-sm btn-outline-secondary text-white border-0 p-2"
                  disabled={scale >= 3}
                  title="Zoom In"
                  style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
                >
                  <FiZoomIn size={18} />
                </button>
                <button
                  onClick={handleZoomOut}
                  className="btn btn-sm btn-outline-secondary text-white border-0 p-2"
                  disabled={scale <= 1}
                  title="Zoom Out"
                  style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
                >
                  <FiZoomOut size={18} />
                </button>
                {scale > 1 && (
                  <button
                    onClick={handleReset}
                    className="btn btn-sm btn-outline-secondary text-white border-0 p-2"
                    title="Reset Zoom"
                    style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
                  >
                    <FiMinimize size={18} />
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="btn btn-sm btn-outline-secondary text-danger border-0 p-2 ms-2"
                  title="Close Preview (ESC)"
                  style={{ backgroundColor: 'rgba(239,68,68,0.05)' }}
                >
                  <FiX size={18} />
                </button>
              </div>
            </div>

            {/* Image viewer canvas area */}
            <div
              ref={viewerRef}
              className="flex-grow-1 position-relative d-flex justify-content-center align-items-center overflow-hidden"
              style={{
                cursor: scale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default',
                backgroundColor: 'var(--bg-secondary)',
              }}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onWheel={handleWheel}
            >
              {scale > 1 && (
                <div
                  className="position-absolute top-3 start-3 d-flex align-items-center gap-1 px-2 py-1 rounded"
                  style={{ backgroundColor: 'rgba(0,0,0,0.5)', fontSize: '0.75rem', zIndex: 10, color: '#06b6d4' }}
                >
                  <FiMove size={12} />
                  <span>Pan Mode ({Math.round(scale * 100)}%)</span>
                </div>
              )}

              <motion.img
                src={imageUrl}
                alt={productName}
                style={{
                  transformOrigin: 'center center',
                  maxHeight: '100%',
                  maxWidth: '100%',
                  objectFit: 'contain',
                  userSelect: 'none',
                }}
                animate={{
                  scale,
                  x: position.x,
                  y: position.y,
                }}
                transition={isDragging ? { type: 'tween', duration: 0 } : { type: 'spring', damping: 25, stiffness: 200 }}
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ImageViewer;

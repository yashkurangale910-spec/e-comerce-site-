import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Heart, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '../types/Product';
import { useCart } from '../context/CartContext';
import './ProductDetail.css';

interface ProductDetailProps {
    product: Product;
    isOpen: boolean;
    onClose: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, isOpen, onClose }) => {
    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || '');
    const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || '');
    const [showAddedToast, setShowAddedToast] = useState(false);
    const { addToCart } = useCart();

    const handleAddToCart = () => {
        addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image
        });
        setShowAddedToast(true);
        setTimeout(() => setShowAddedToast(false), 2000);
    };

    const nextImage = () => {
        setSelectedImage((prev) => (prev + 1) % product.images.length);
    };

    const prevImage = () => {
        setSelectedImage((prev) => (prev - 1 + product.images.length) % product.images.length);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        className="product-detail-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />
                    <motion.div
                        className="product-detail-modal"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    >
                        <button className="close-detail" onClick={onClose}>
                            <X size={24} />
                        </button>

                        <div className="product-detail-content">
                            {/* Image Gallery */}
                            <div className="product-detail-gallery">
                                <div className="main-image-container">
                                    <img
                                        src={product.images[selectedImage]}
                                        alt={product.name}
                                        className="main-product-image"
                                    />
                                    {product.images.length > 1 && (
                                        <>
                                            <button className="gallery-nav prev" onClick={prevImage}>
                                                <ChevronLeft size={24} />
                                            </button>
                                            <button className="gallery-nav next" onClick={nextImage}>
                                                <ChevronRight size={24} />
                                            </button>
                                        </>
                                    )}
                                </div>
                                <div className="thumbnail-gallery">
                                    {product.images.map((img, idx) => (
                                        <img
                                            key={idx}
                                            src={img}
                                            alt={`${product.name} ${idx + 1}`}
                                            className={`thumbnail ${selectedImage === idx ? 'active' : ''}`}
                                            onClick={() => setSelectedImage(idx)}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Product Info */}
                            <div className="product-detail-info">
                                {product.tag && <span className="product-detail-tag">{product.tag}</span>}
                                <h2 className="product-detail-name">{product.name}</h2>
                                <div className="product-detail-rating">
                                    {product.rating && (
                                        <>
                                            <div className="stars">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star
                                                        key={i}
                                                        size={16}
                                                        fill={i < Math.floor(product.rating!) ? '#000' : 'none'}
                                                        stroke={i < Math.floor(product.rating!) ? '#000' : '#ccc'}
                                                    />
                                                ))}
                                            </div>
                                            <span className="rating-text">
                                                {product.rating} ({product.reviewCount} reviews)
                                            </span>
                                        </>
                                    )}
                                </div>
                                <p className="product-detail-price">{product.price}</p>
                                <p className="product-detail-description">{product.description}</p>

                                {/* Color Selection */}
                                {product.colors && product.colors.length > 0 && (
                                    <div className="product-options">
                                        <label>Color: {selectedColor}</label>
                                        <div className="color-options">
                                            {product.colors.map((color) => (
                                                <button
                                                    key={color}
                                                    className={`color-option ${selectedColor === color ? 'selected' : ''}`}
                                                    onClick={() => setSelectedColor(color)}
                                                    title={color}
                                                >
                                                    {color}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Size Selection */}
                                {product.sizes && product.sizes.length > 0 && (
                                    <div className="product-options">
                                        <label>Size</label>
                                        <div className="size-options">
                                            {product.sizes.map((size) => (
                                                <button
                                                    key={size}
                                                    className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                                                    onClick={() => setSelectedSize(size)}
                                                >
                                                    {size}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Stock Status */}
                                <div className="stock-status">
                                    {product.inStock ? (
                                        <span className="in-stock">In Stock</span>
                                    ) : (
                                        <span className="out-of-stock">Out of Stock</span>
                                    )}
                                </div>

                                {/* Action Buttons */}
                                <div className="product-detail-actions">
                                    <button
                                        className="add-to-bag-btn"
                                        onClick={handleAddToCart}
                                        disabled={!product.inStock}
                                    >
                                        <ShoppingBag size={20} />
                                        <span>Add to Bag</span>
                                    </button>
                                    <button className="wishlist-btn">
                                        <Heart size={20} />
                                    </button>
                                </div>

                                {/* Product Details */}
                                <div className="product-details-section">
                                    <h3>Details</h3>
                                    <ul className="details-list">
                                        {product.details.map((detail, idx) => (
                                            <li key={idx}>{detail}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Toast Notification */}
                        <AnimatePresence>
                            {showAddedToast && (
                                <motion.div
                                    className="added-toast"
                                    initial={{ opacity: 0, y: 50 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 50 }}
                                >
                                    Added to bag!
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default ProductDetail;

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import type { Product } from '../types/Product';
import './ProductCard.css';

interface ProductCardProps {
    product: Product;
    onQuickView: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const { addToCart } = useCart();

    const handleQuickView = () => {
        onQuickView(product);
    };

    const handleQuickAdd = () => {
        addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image
        });
        setShowToast(true);
        setTimeout(() => setShowToast(false), 2000);
    };

    return (
        <motion.div
            className="product-card"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            <div className="product-image-wrapper">
                {product.tag && <span className="product-tag">{product.tag}</span>}

                <img
                    src={product.image}
                    alt={product.name}
                    className={`product-image ${isHovered ? 'hidden' : ''}`}
                />
                <img
                    src={product.hoverImage}
                    alt={`${product.name} detail`}
                    className={`product-image hover-image ${isHovered ? 'visible' : ''}`}
                />

                <AnimatePresence>
                    {isHovered && (
                        <motion.div
                            className="product-actions"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                        >
                            <button className="action-btn quick-view" onClick={handleQuickView}>
                                <Eye size={18} />
                                <span>Quick View</span>
                            </button>
                            <button className="action-btn quick-add" onClick={handleQuickAdd}>
                                <ShoppingBag size={18} />
                                <span>Quick Add</span>
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">{product.price}</p>
            </div>

            <AnimatePresence>
                {showToast && (
                    <motion.div
                        className="add-to-cart-toast"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                    >
                        Added to bag!
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default ProductCard;

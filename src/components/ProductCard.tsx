import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Eye } from 'lucide-react';
import './ProductCard.css';

interface ProductCardProps {
    id: number;
    name: string;
    price: string;
    image: string;
    hoverImage: string;
    tag?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ name, price, image, hoverImage, tag }) => {
    const [isHovered, setIsHovered] = useState(false);

    const handleQuickView = () => {
        alert(`Quick View: ${name}\nPrice: ${price}\n\nThis would open a product detail modal.`);
    };

    const handleQuickAdd = () => {
        alert(`Added "${name}" to cart!\nPrice: ${price}`);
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
                {tag && <span className="product-tag">{tag}</span>}

                <img
                    src={image}
                    alt={name}
                    className={`product-image ${isHovered ? 'hidden' : ''}`}
                />
                <img
                    src={hoverImage}
                    alt={`${name} detail`}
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
                <h3 className="product-name">{name}</h3>
                <p className="product-price">{price}</p>
            </div>
        </motion.div>
    );
};

export default ProductCard;

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './CartDrawer.css';

interface CartDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
    const { items, cartCount, subtotal, updateQuantity, removeFromCart } = useCart();

    const handleCheckout = () => {
        alert(`Proceeding to checkout with ${cartCount} item(s)\nSubtotal: $${subtotal.toFixed(2)}\n\nThis would redirect to checkout page.`);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        className="cart-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />
                    <motion.div
                        className="cart-drawer"
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    >
                        <div className="cart-header">
                            <div className="cart-title">
                                <ShoppingBag size={20} />
                                <span>Bag ({cartCount})</span>
                            </div>
                            <button className="close-cart" onClick={onClose}>
                                <X size={24} />
                            </button>
                        </div>

                        <div className="cart-content">
                            {items.length === 0 ? (
                                <div className="empty-cart">
                                    <p>Your bag is empty</p>
                                    <button className="continue-shopping" onClick={onClose}>
                                        Continue Shopping
                                    </button>
                                </div>
                            ) : (
                                <div className="cart-items">
                                    {items.map((item) => (
                                        <motion.div
                                            key={item.id}
                                            className="cart-item"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, x: 100 }}
                                        >
                                            <img src={item.image} alt={item.name} className="cart-item-image" />
                                            <div className="cart-item-details">
                                                <h4 className="cart-item-name">{item.name}</h4>
                                                <p className="cart-item-price">{item.price}</p>

                                                <div className="cart-item-actions">
                                                    <div className="quantity-controls">
                                                        <button
                                                            className="quantity-btn"
                                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                            aria-label="Decrease quantity"
                                                        >
                                                            <Minus size={14} />
                                                        </button>
                                                        <span className="quantity">{item.quantity}</span>
                                                        <button
                                                            className="quantity-btn"
                                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                            aria-label="Increase quantity"
                                                        >
                                                            <Plus size={14} />
                                                        </button>
                                                    </div>

                                                    <button
                                                        className="remove-btn"
                                                        onClick={() => removeFromCart(item.id)}
                                                        aria-label="Remove item"
                                                    >
                                                        <Trash2 size={16} />
                                                        <span>Remove</span>
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="cart-footer">
                            <div className="cart-checkout-details">
                                <div className="cart-summary-row">
                                    <span>Subtotal</span>
                                    <span>${subtotal.toFixed(2)}</span>
                                </div>
                                <p className="shipping-info">Shipping and taxes calculated at checkout.</p>
                            </div>
                            <button
                                className="checkout-btn"
                                disabled={items.length === 0}
                                onClick={handleCheckout}
                            >
                                Checkout
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartDrawer;

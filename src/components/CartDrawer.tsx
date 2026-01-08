import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag } from 'lucide-react';
import './CartDrawer.css';

interface CartDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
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
                                <span>Bag (0)</span>
                            </div>
                            <button className="close-cart" onClick={onClose}>
                                <X size={24} />
                            </button>
                        </div>

                        <div className="cart-content">
                            <div className="empty-cart">
                                <p>Your bag is empty</p>
                                <button className="continue-shopping" onClick={onClose}>
                                    Continue Shopping
                                </button>
                            </div>
                        </div>

                        <div className="cart-footer">
                            <div className="cart-checkout-details">
                                <div className="cart-summary-row">
                                    <span>Subtotal</span>
                                    <span>$0.00</span>
                                </div>
                                <p className="shipping-info">Shipping and taxes calculated at checkout.</p>
                            </div>
                            <button className="checkout-btn" disabled>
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

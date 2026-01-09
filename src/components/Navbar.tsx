import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, User, ShoppingBag, Menu, X } from 'lucide-react';
import SearchOverlay from './SearchOverlay';
import CartDrawer from './CartDrawer';
import ProductDetail from './ProductDetail';
import { useCart } from '../context/CartContext';
import type { Product } from '../types/Product';
import './Navbar.css';

const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const { cartCount } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Shop All', href: '#' },
        { name: 'New Arrivals', href: '#' },
        { name: 'Bags', href: '#' },
        { name: 'Small Leather Goods', href: '#' },
        { name: 'About', href: '#' },
    ];

    const handleProductClick = (product: Product) => {
        setSelectedProduct(product);
    };

    return (
        <>
            <div className="announcement-bar">
                Free ground shipping on all orders over $95.
            </div>

            <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
                <div className="container nav-content">
                    <div className="nav-left">
                        <button className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(true)}>
                            <Menu size={20} />
                        </button>
                        <div className="logo">VALERIE</div>
                    </div>

                    <ul className="nav-center desktop-only">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a href={link.href}>{link.name}</a>
                            </li>
                        ))}
                    </ul>

                    <div className="nav-right">
                        <button
                            className="nav-icon desktop-only"
                            onClick={() => setIsSearchOpen(true)}
                        >
                            <Search size={20} strokeWidth={1.5} />
                        </button>
                        <button className="nav-icon"><User size={20} strokeWidth={1.5} /></button>
                        <button
                            className="nav-icon bag-icon"
                            onClick={() => setIsCartOpen(true)}
                        >
                            <ShoppingBag size={20} strokeWidth={1.5} />
                            <span className="bag-count">{cartCount}</span>
                        </button>
                    </div>
                </div>
            </nav>

            <SearchOverlay
                isOpen={isSearchOpen}
                onClose={() => setIsSearchOpen(false)}
                onProductClick={handleProductClick}
            />
            <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

            {selectedProduct && (
                <ProductDetail
                    product={selectedProduct}
                    isOpen={!!selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                />
            )}

            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        className="mobile-menu-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        <motion.div
                            className="mobile-menu"
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        >
                            <div className="mobile-menu-header">
                                <div className="logo">VALERIE</div>
                                <button onClick={() => setIsMobileMenuOpen(false)}>
                                    <X size={24} />
                                </button>
                            </div>
                            <ul className="mobile-nav-links">
                                {navLinks.map((link) => (
                                    <li key={link.name}>
                                        <a href={link.href} onClick={() => setIsMobileMenuOpen(false)}>
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;

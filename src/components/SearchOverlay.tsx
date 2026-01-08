import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';
import './SearchOverlay.css';

interface SearchOverlayProps {
    isOpen: boolean;
    onClose: () => void;
}

const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose }) => {
    const popularSearches = ['Tote Bags', 'Leather Accessories', 'New Arrivals', 'Small Goods'];

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="search-overlay"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                >
                    <div className="container search-container">
                        <div className="search-header">
                            <div className="search-input-wrapper">
                                <Search size={20} className="search-icon-inner" />
                                <input
                                    type="text"
                                    placeholder="Search for items, categories..."
                                    autoFocus
                                    className="search-input"
                                />
                            </div>
                            <button className="close-search" onClick={onClose}>
                                <X size={24} />
                            </button>
                        </div>

                        <div className="search-content">
                            <div className="search-section">
                                <h3 className="search-section-title">Popular Searches</h3>
                                <ul className="popular-list">
                                    {popularSearches.map((term) => (
                                        <li key={term}>
                                            <button className="popular-item">
                                                {term} <ArrowRight size={14} />
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="search-backdrop" onClick={onClose} />
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default SearchOverlay;

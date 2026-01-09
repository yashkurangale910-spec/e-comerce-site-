import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { searchProducts } from '../data/products';
import type { Product } from '../types/Product';
import './SearchOverlay.css';

interface SearchOverlayProps {
    isOpen: boolean;
    onClose: () => void;
    onProductClick: (product: Product) => void;
}

const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose, onProductClick }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<Product[]>([]);

    useEffect(() => {
        if (query.trim()) {
            const searchResults = searchProducts(query);
            setResults(searchResults);
        } else {
            setResults([]);
        }
    }, [query]);

    useEffect(() => {
        if (isOpen) {
            setQuery('');
            setResults([]);
        }
    }, [isOpen]);

    const handleProductClick = (product: Product) => {
        onProductClick(product);
        onClose();
    };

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
                                    className="search-input"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    autoFocus
                                />
                            </div>
                            <button className="close-search" onClick={onClose}>
                                <X size={24} />
                            </button>
                        </div>

                        <div className="search-content">
                            {query.trim() && results.length === 0 && (
                                <div className="no-results">
                                    <p>No products found for "{query}"</p>
                                </div>
                            )}

                            {results.length > 0 && (
                                <div className="search-results-grid">
                                    {results.map((product) => (
                                        <motion.div
                                            key={product.id}
                                            className="search-result-item"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            onClick={() => handleProductClick(product)}
                                        >
                                            <img src={product.image} alt={product.name} className="result-image" />
                                            <div className="result-info">
                                                <h4>{product.name}</h4>
                                                <p className="result-price">{product.price}</p>
                                                {product.tag && <span className="result-tag">{product.tag}</span>}
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}

                            {!query.trim() && (
                                <div className="search-section">
                                    <h3 className="search-section-title">Popular Searches</h3>
                                    <div className="popular-tags">
                                        <button onClick={() => setQuery('tote')}>Tote Bags</button>
                                        <button onClick={() => setQuery('leather')}>Leather</button>
                                        <button onClick={() => setQuery('wallet')}>Wallets</button>
                                        <button onClick={() => setQuery('backpack')}>Backpacks</button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="search-backdrop" onClick={onClose} />
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default SearchOverlay;

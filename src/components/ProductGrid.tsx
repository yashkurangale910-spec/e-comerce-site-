import React, { useState } from 'react';
import ProductCard from './ProductCard';
import ProductDetail from './ProductDetail';
import { products } from '../data/products';
import type { Product } from '../types/Product';
import './ProductGrid.css';

const ProductGrid: React.FC = () => {
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    const handleQuickView = (product: Product) => {
        setSelectedProduct(product);
    };

    const handleCloseDetail = () => {
        setSelectedProduct(null);
    };

    return (
        <>
            <section className="product-grid-section">
                <div className="container">
                    <div className="grid-header">
                        <h2 className="grid-title">Essential Collection</h2>
                        <p className="grid-subtitle">Discover our most-loved pieces, designed for the modern woman.</p>
                    </div>
                    <div className="product-grid">
                        {products.slice(0, 3).map(product => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onQuickView={handleQuickView}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {selectedProduct && (
                <ProductDetail
                    product={selectedProduct}
                    isOpen={!!selectedProduct}
                    onClose={handleCloseDetail}
                />
            )}
        </>
    );
};

export default ProductGrid;

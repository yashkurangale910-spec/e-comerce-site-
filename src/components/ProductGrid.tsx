import React from 'react';
import ProductCard from './ProductCard';
import './ProductGrid.css';

const ProductGrid: React.FC = () => {
    const products = [
        {
            id: 1,
            name: "Classic Easy Tote",
            price: "$248",
            image: "/products/tote-front.png",
            hoverImage: "/products/tote-hover.png",
            tag: "Best Seller"
        },
        {
            id: 2,
            name: "Structured Leather Tote",
            price: "$278",
            image: "/products/structured-front.png",
            hoverImage: "/products/structured-hover.png",
            tag: "New Arrival"
        },
        {
            id: 3,
            name: "Leather Travel Case Set",
            price: "$128",
            image: "/products/pouch-front.png",
            hoverImage: "/products/pouch-hover.png"
        }
    ];

    return (
        <section className="product-grid-section">
            <div className="container">
                <div className="grid-header">
                    <h2 className="grid-title">Essential Collection</h2>
                    <p className="grid-subtitle">Discover our most-loved pieces, designed for the modern woman.</p>
                </div>
                <div className="product-grid">
                    {products.map(product => (
                        <ProductCard key={product.id} {...product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductGrid;

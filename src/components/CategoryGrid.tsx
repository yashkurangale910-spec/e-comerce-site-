import React from 'react';
import './CategoryGrid.css';

const categories = [
    {
        title: 'Bags',
        image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=2069&auto=format&fit=crop', // Fallback
        localImage: '/bags.png',
        link: '#bags'
    },
    {
        title: 'Apparel',
        image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1974&auto=format&fit=crop', // Fallback
        localImage: '/apparel.png',
        link: '#apparel'
    },
    {
        title: 'Accessories',
        image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2070&auto=format&fit=crop', // Fallback
        localImage: '/accessories.png',
        link: '#accessories'
    },
    {
        title: 'Lifestyle',
        image: 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?q=80&w=2070&auto=format&fit=crop', // Fallback
        localImage: '/lifestyle.png',
        link: '#lifestyle'
    }
];

const CategoryGrid: React.FC = () => {
    return (
        <section className="category-grid-section">
            <div className="container">
                <h2 className="section-title">Shop by Category</h2>
                <div className="category-grid">
                    {categories.map((category, index) => (
                        <a href={category.link} key={index} className="category-card">
                            <div className="category-image-wrapper">
                                <img
                                    src={category.localImage}
                                    alt={category.title}
                                    className="category-image"
                                    onError={(e) => {
                                        const img = e.target as HTMLImageElement;
                                        img.src = category.image;
                                    }}
                                />
                            </div>
                            <div className="category-info">
                                <h3 className="category-name">{category.title}</h3>
                                <span className="category-cta">Shop Now</span>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CategoryGrid;

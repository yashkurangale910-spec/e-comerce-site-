import React from 'react';
import './FeatureSection.css';

interface FeatureSectionProps {
    title: string;
    subtitle: string;
    description: string;
    image: string;
    imageAlt: string;
    reversed?: boolean;
}

const FeatureSection: React.FC<FeatureSectionProps> = ({
    title,
    subtitle,
    description,
    image,
    imageAlt,
    reversed = false
}) => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <section className={`feature-section ${reversed ? 'reversed' : ''}`}>
            <div className="feature-container">
                <div className="feature-content">
                    <div className="feature-text-block">
                        <span className="feature-subtitle">{subtitle}</span>
                        <h2 className="feature-title">{title}</h2>
                        <p className="feature-description">{description}</p>
                        <button onClick={scrollToTop} className="feature-link">Back to Top</button>
                    </div>
                </div>
                <div className="feature-image-block">
                    <img src={image} alt={imageAlt} className="feature-image" />
                </div>
            </div>
        </section>
    );
};

export default FeatureSection;

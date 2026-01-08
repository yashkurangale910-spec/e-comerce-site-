import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';
import heroImg from '../assets/hero.png';

const Hero: React.FC = () => {
    const scrollToProducts = () => {
        const productsSection = document.querySelector('.product-grid-section');
        productsSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const scrollToPhilosophy = () => {
        const philosophySection = document.querySelector('.feature-section');
        philosophySection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <section className="hero">
            <div className="hero-image-container">
                <img src={heroImg} alt="VALERIE Luxury Tote" className="hero-image" />
                <div className="hero-overlay"></div>
            </div>

            <div className="container hero-content">
                <motion.div
                    className="hero-text"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                >
                    <h1 className="hero-title">Fewer, Better</h1>
                    <p className="hero-subtitle">
                        Thoughtfully designed essentials for the modern wardrobe.
                        Quality above quantity, always.
                    </p>
                    <div className="hero-actions">
                        <button className="btn btn-primary" onClick={scrollToProducts}>Shop New Arrivals</button>
                        <button className="btn btn-secondary" onClick={scrollToPhilosophy}>Our Story</button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;

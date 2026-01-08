import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-column">
                        <h3>Shop</h3>
                        <ul>
                            <li><a href="#">New Arrivals</a></li>
                            <li><a href="#">Best Sellers</a></li>
                            <li><a href="#">Bags</a></li>
                            <li><a href="#">Accessories</a></li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h3>Company</h3>
                        <ul>
                            <li><a href="#">Our Story</a></li>
                            <li><a href="#">Sustainability</a></li>
                            <li><a href="#">Careers</a></li>
                            <li><a href="#">Stores</a></li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h3>Help</h3>
                        <ul>
                            <li><a href="#">Shipping & Returns</a></li>
                            <li><a href="#">Contact Us</a></li>
                            <li><a href="#">FAQ</a></li>
                            <li><a href="#">Accessibility</a></li>
                        </ul>
                    </div>
                    <div className="footer-column newsletter-col">
                        <h3>Stay Connected</h3>
                        <p>Sign up for early access to new launches and events.</p>
                        <div className="newsletter-form">
                            <input type="email" placeholder="Enter your email" />
                            <button type="button">Subscribe</button>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <div className="logo">VALERIE</div>
                    <p>&copy; {new Date().getFullYear()} Valerie. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

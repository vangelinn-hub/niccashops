import React, { useRef } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Collections from './components/Collections';
import Products from './components/Products';
import DealOfWeek from './components/DealOfWeek';
import Features from './components/Features';
import PromoFooter from './components/PromoFooter';

function App() {
    const productsRef = useRef();
    const collectionsRef = useRef();
    const dealRef = useRef();
    const footerRef = useRef();
    const topRef = useRef();

    function scrollTo(section) {
        let ref = null;
        if (section === 'products') ref = productsRef;
        else if (section === 'collections') ref = collectionsRef;
        else if (section === 'deal') ref = dealRef;
        else if (section === 'footer') ref = footerRef;
        else ref = topRef;
        if (ref && ref.current) {
            ref.current.scrollIntoView({ behavior: 'smooth' });
        }
    }

    return (
        <div className="App" ref={topRef}>
            <Header onNavigate={s => scrollTo(s)} />
            <main>
                <Hero onShopNow={() => scrollTo('products')} />
                <div ref={collectionsRef}>
                    <Collections onShop={() => scrollTo('products')} />
                </div>
                <div ref={productsRef}>
                    <Products />
                </div>
                <div ref={dealRef}>
                    <DealOfWeek />
                </div>
                <Features />
                <div ref={footerRef}>
                    <PromoFooter />
                </div>
            </main>
            <footer>
                <div className="footer-inner">
                    <div className="footer-section">
                        <h3>About NICCA</h3>
                        <p>Premium home accessories and furniture for modern living spaces.</p>
                    </div>
                    <div className="footer-section">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="#home">Shop All</a></li>
                            <li><a href="#collections">Collections</a></li>
                            <li><a href="#deals">Sale Items</a></li>
                            <li><a href="#blog">Blog</a></li>
                        </ul>
                    </div>
                    <div className="footer-section">
                        <h3>Customer Service</h3>
                        <ul>
                            <li><a href="#contact">Contact Us</a></li>
                            <li><a href="#shipping">Shipping Info</a></li>
                            <li><a href="#returns">Returns</a></li>
                            <li><a href="#faq">FAQ</a></li>
                        </ul>
                    </div>
                    <div className="footer-section">
                        <h3>Follow Us</h3>
                        <ul>
                            <li><a href="#fb">Facebook</a></li>
                            <li><a href="#ig">Instagram</a></li>
                            <li><a href="#pin">Pinterest</a></li>
                            <li><a href="#tw">Twitter</a></li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2026 NICCA. All rights reserved. Premium Home Accessories</p>
                </div>
            </footer>
        </div>
    );
}

export default App;

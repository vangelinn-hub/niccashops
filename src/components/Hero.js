import React from 'react';

function Hero({ onShopNow }) {
    return (
        <section className='hero'>
            <div className='hero-inner'>
                <div className='hero-content'>
                    <div className='eyebrow'>Welcome to NICCA</div>
                    <h1 className='hero-title'>Premium Home Accessories</h1>
                    <p className='hero-copy'>
                        Discover beautiful furniture, decor, and accessories to transform your living space.
                        Quality crafted items for every room in your home.
                    </p>
                    <button className='btn-primary' onClick={onShopNow}>
                        Shop Now
                    </button>
                </div>
                <div className='hero-media'>
                    <div className='media-placeholder'>
                        <img src='/sofa.svg' alt='Featured furniture' />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;

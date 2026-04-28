import React, { useState, forwardRef } from 'react';

const Products = forwardRef(function Products(_, ref) {
    const homeAccessoryImages = [
        '/sofa.svg',
        '/table.svg',
        '/cabinet.svg',
        '/lamp.svg',
        '/mirror.svg',
        '/bookshelf.svg',
        '/pillow.svg',
        '/curtains.svg'
    ];

    const initial = [
        { id: 1, title: 'Modern Sofa', category: 'Living Room', price: 1299, reviews: 4200, image: homeAccessoryImages[0] },
        { id: 2, title: 'Dining Table', category: 'Dining', price: 899, reviews: 3100, image: homeAccessoryImages[1] },
        { id: 3, title: 'Storage Cabinet', category: 'Storage', price: 599, reviews: 2800, image: homeAccessoryImages[2] },
        { id: 4, title: 'Floor Lamp', category: 'Lighting', price: 249, reviews: 1950, image: homeAccessoryImages[3] },
        { id: 5, title: 'Wall Mirror', category: 'Decor', price: 179, reviews: 1650, image: homeAccessoryImages[4] },
        { id: 6, title: 'Bookshelf', category: 'Storage', price: 529, reviews: 2100, image: homeAccessoryImages[5] },
        { id: 7, title: 'Cushion Pillow', category: 'Bedroom', price: 89, reviews: 3400, image: homeAccessoryImages[6] },
        { id: 8, title: 'Premium Curtains', category: 'Window', price: 149, reviews: 2200, image: homeAccessoryImages[7] },
    ];

    const [products, setProducts] = useState(initial);
    const [activeTab, setActiveTab] = useState('ALL');
    const [wishlist, setWishlist] = useState(new Set());

    function toggleWishlist(id) {
        setWishlist(prev => {
            const copy = new Set(prev);
            if (copy.has(id)) copy.delete(id);
            else copy.add(id);
            return copy;
        });
    }

    function loadMore() {
        const start = products.length + 1;
        const more = new Array(4).fill(0).map((_, i) => ({
            id: start + i,
            title: `Premium Item ${start + i}`,
            category: ['Living Room', 'Bedroom', 'Dining', 'Storage'][i % 4],
            price: Math.floor(Math.random() * 2000) + 100,
            reviews: Math.floor(Math.random() * 5000) + 500,
            image: homeAccessoryImages[i % homeAccessoryImages.length]
        }));
        setProducts(p => p.concat(more));
    }

    function filtered() {
        if (activeTab === 'ALL') return products;
        if (activeTab === 'NEW ARRIVALS') return products.slice(0, 4);
        if (activeTab === 'BEST SELLER') return products.filter((_, i) => i % 2 === 0);
        if (activeTab === 'TOP RATED') return products.filter(p => p.reviews > 2000);
        return products;
    }

    return ( <
        section className = "products"
        ref = { ref } >
        <
        div className = "products-inner" >
        <
        h2 className = "products-title" > Our Premium Collection < /h2> <
        div className = "products-tabs" > {
            ['ALL', 'NEW ARRIVALS', 'BEST SELLER', 'TOP RATED'].map(tab => ( <
                button key = { tab }
                className = { `tab ${tab === activeTab ? 'active' : ''}` }
                onClick = {
                    () => setActiveTab(tab) } >
                { tab } <
                /button>
            ))
        } <
        /div>

        <
        div className = "product-grid" > {
            filtered().map(p => ( <
                div key = { p.id }
                className = "product-card" >
                <
                div className = "product-media" >
                <
                img src = { p.image }
                alt = { p.title }
                /> <
                /div> <
                div className = "product-meta" >
                <
                div className = "product-cat" > { p.category } < /div> <
                div className = "wishlist"
                onClick = {
                    () => toggleWishlist(p.id) }
                style = {
                    { cursor: 'pointer' } } >
                { wishlist.has(p.id) ? '♥' : '♡' } <
                /div> <
                /div> <
                div className = "product-title" > { p.title } < /div> <
                div className = "product-bottom" >
                <
                div className = "product-reviews" >
                <
                span className = "star" > ★★★★★ < /span> <
                span className = "rev-count" > {
                    (p.reviews / 1000).toFixed(1) }
                k < /span> <
                /div> <
                div className = "product-price" > $ { p.price } < /div> <
                /div> <
                /div>
            ))
        } <
        /div>

        <
        div className = "products-footer" >
        <
        button className = "btn-primary"
        onClick = { loadMore } >
        Load More <
        /button> <
        /div> <
        /div> <
        /section>
    );
});

export default Products;
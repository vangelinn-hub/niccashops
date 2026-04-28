import React from 'react';

function Features() {
    const features = [{
            icon: '🚚',
            title: 'Free Shipping',
            desc: 'On all orders over $100. Fast and reliable delivery to your doorstep.'
        },
        {
            icon: '💳',
            title: 'Secure Payment',
            desc: 'Safe transactions with multiple payment options available.'
        },
        {
            icon: '🔄',
            title: 'Easy Returns',
            desc: '30-day money-back guarantee on all purchases.'
        },
        {
            icon: '⭐',
            title: 'Premium Quality',
            desc: 'All products are carefully selected for quality and durability.'
        }
    ];

    return ( <
        section className = "features" >
        <
        div className = "features-inner" > {
            features.map((feat, i) => ( <
                div key = { i }
                className = "feature" >
                <
                div className = "feat-icon" > { feat.icon } < /div> <
                div >
                <
                h3 className = "feat-title" > { feat.title } < /h3> <
                p className = "feat-copy" > { feat.desc } < /p> <
                /div> <
                /div>
            ))
        } <
        /div> <
        /section>
    );
}

export default Features;
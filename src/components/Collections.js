import React from 'react';

function Collections({ onShop }) {
    const collections = [
        { id: 1, name: 'Living Room', image: '/sofa.svg', count: 24 },
        { id: 2, name: 'Bedroom', image: '/pillow.svg', count: 18 },
        { id: 3, name: 'Dining', image: '/table.svg', count: 15 },
    ];

    return ( <
        section className = "collections" >
        <
        div className = "collections-inner" >
        <
        h2 className = "section-title" > Shop by Collection < /h2> <
        div className = "collection-grid" > {
            collections.map(col => ( <
                div key = { col.id }
                className = "card"
                onClick = { onShop } >
                <
                div className = "card-media" >
                <
                img src = { col.image }
                alt = { col.name }
                /> <
                /div> <
                div className = "card-body" >
                <
                h3 className = "collection-name" > { col.name } < /h3> <
                p className = "collection-count" > { col.count }
                products < /p> <
                /div> <
                /div>
            ))
        } <
        /div> <
        /div> <
        /section>
    );
}

export default Collections;
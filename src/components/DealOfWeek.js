import React, { forwardRef } from 'react';

const DealOfWeek = forwardRef(function DealOfWeek(_, ref) {
    return ( <
        section className = "deal-week"
        ref = { ref } >
        <
        div className = "deal-inner" >
        <
        div className = "deal-content" >
        <
        h2 className = "deal-title" > Deal of the Week < /h2> <
        p className = "deal-copy" >
        Limited time offer!Our premium leather sofa is now at an incredible price.Perfect
        for creating a cozy living space.High - quality materials with modern design. <
        /p> <
        button className = "btn-primary" > Explore Deal < /button> <
        /div> <
        div className = "deal-media" >
        <
        img src = "/sofa.svg"
        alt = "Deal of the week" / >
        <
        /div> <
        /div> <
        /section>
    );
});

export default DealOfWeek;
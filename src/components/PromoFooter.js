import React, { forwardRef } from 'react';

const PromoFooter = forwardRef(function PromoFooter(_, ref) {
    const [email, setEmail] = React.useState('');

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (email) {
            alert(`Thank you for subscribing with ${email}!`);
            setEmail('');
        }
    };

    return ( <
        section className = "promo-footer"
        ref = { ref } >
        <
        div className = "promo-inner" >
        <
        h2 > Subscribe to Our Newsletter < /h2> <
        p > Get exclusive deals, new arrivals, and interior design tips delivered to your inbox. < /p> <
        form className = "newsletter-form"
        onSubmit = { handleSubscribe } >
        <
        input type = "email"
        placeholder = "Enter your email"
        value = { email }
        onChange = {
            (e) => setEmail(e.target.value) }
        required /
        >
        <
        button type = "submit"
        className = "btn-primary" >
        Subscribe <
        /button> <
        /form> <
        /div> <
        /section>
    );
});

export default PromoFooter;
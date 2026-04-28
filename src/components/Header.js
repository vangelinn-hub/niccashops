import React from 'react';

function Header({ onNavigate }) {
    return ( <
        header className = "site-header" >
        <
        div className = "header-inner" >
        <
        div className = "brand" > NICCA < /div> <
        nav className = "nav" >
        <
        button type = "button"
        className = "nav-link"
        onClick = {
            () => onNavigate('top') } >
        HOME <
        /button> <
        button type = "button"
        className = "nav-link"
        onClick = {
            () => onNavigate('collections') } >
        COLLECTIONS <
        /button> <
        button type = "button"
        className = "nav-link"
        onClick = {
            () => onNavigate('products') } >
        SHOP <
        /button> <
        button type = "button"
        className = "nav-link"
        onClick = {
            () => onNavigate('deal') } >
        DEALS <
        /button> <
        button type = "button"
        className = "nav-link"
        onClick = {
            () => onNavigate('footer') } >
        CONTACT <
        /button> <
        /nav> <
        div className = "header-actions" >
        <
        span > 🔍 < /span> <
        span > ♡ < /span> <
        span > 🛒 < /span> <
        /div> <
        /div> <
        /header>
    );
}

export default Header;
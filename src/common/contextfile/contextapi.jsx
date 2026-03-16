import React, { createContext, useState, useEffect } from 'react'

const contextcart = createContext();

export default function Contextapi({ children }) {

    // Load cart from localStorage
    const [cartitem, setcartitem] = useState(() => {
        const savedCart = localStorage.getItem("cart");
        return savedCart ? JSON.parse(savedCart) : [];
    });

    // Save cart to localStorage whenever cartitem changes
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cartitem));
    }, [cartitem]);

    const data = { cartitem, setcartitem };

    return (
        <contextcart.Provider value={data}>
            {children}
        </contextcart.Provider>
    )
}

export { contextcart };
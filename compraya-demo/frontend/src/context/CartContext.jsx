import React, { createContext, useContext, useState, useEffect } from 'react';

// 1. Creamos el Contexto
const CartContext = createContext();

// 2. Hook personalizado para usar el carrito fácilmente
export const useCart = () => {
  return useContext(CartContext);
};

// 3. Proveedor del Contexto que envuelve la app
export const CartProvider = ({ children }) => {
  // Inicializamos el estado desde LocalStorage si existe
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('compraya_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Guardamos en LocalStorage cada vez que cambie 'cart'
  useEffect(() => {
    localStorage.setItem('compraya_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find(item => item._id === product._id);
      if (existing) {
        return prev.map(item => 
          item._id === product._id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }
      return [...prev, { ...product, cantidad: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item._id !== id));
  };

  const clearCart = () => setCart([]);

  const totalItems = cart.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrice = cart.reduce((acc, item) => {
    const price = item.precio.descuento || item.precio.base;
    return acc + (price * item.cantidad);
  }, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
};

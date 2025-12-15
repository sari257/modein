import React, { createContext, useState, useContext } from 'react';
import initialProducts from '../data/products.js';

// 1. Crear el contexto
export const ShopContext = createContext();

// Hook personalizado para usar el contexto más fácilmente
export const useShop = () => {
  const context = useContext(ShopContext);
  if (context === undefined) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};

// 2. Crear el Proveedor del contexto
export const ShopProvider = ({ children }) => {
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);

  // Función para agregar un producto al carrito
  const addToCart = (productId, quantity = 1) => {
    const product = products.find((p) => p.id === productId);
    if (!product) {
      console.error('Producto no encontrado.');
      return;
    }

    if (product.stock < quantity) {
      console.error('No hay suficiente stock disponible.');
      alert('No hay suficiente stock para agregar este producto.');
      return;
    }

    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === productId);
      if (existingItem) {
        // Si el item ya está, actualiza la cantidad si hay stock
        const newQuantity = existingItem.quantity + quantity;
        if (product.stock < newQuantity) {
          alert('No puedes agregar más de la cantidad disponible en stock.');
          return prevCart;
        }
        return prevCart.map((item) =>
          item.id === productId ? { ...item, quantity: newQuantity } : item
        );
      } else {
        // Si es un item nuevo, lo agrega al carrito
        return [...prevCart, { ...product, quantity }];
      }
    });
  };

  // Función para quitar un producto del carrito
  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };
  
  // Función para actualizar la cantidad de un producto en el carrito
  const updateCartItemQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    const product = products.find((p) => p.id === productId);
    if (product.stock < newQuantity) {
      alert('No hay suficiente stock disponible.');
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // Función para simular la compra y actualizar el stock
  const checkout = () => {
    setProducts((prevProducts) => {
      const newProducts = [...prevProducts];
      cart.forEach((cartItem) => {
        const productIndex = newProducts.findIndex((p) => p.id === cartItem.id);
        if (productIndex !== -1) {
          newProducts[productIndex].stock -= cartItem.quantity;
        }
      });
      return newProducts;
    });
    // Vaciar el carrito después de la compra
    setCart([]);
    alert('¡Gracias por tu compra!');
  };

  // Función para calcular el total del carrito
  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  };

  // El valor que será accesible por los componentes hijos
  const contextValue = {
    products,
    cart,
    addToCart,
    removeFromCart,
    updateCartItemQuantity,
    getCartTotal,
    checkout,
  };

  return (
    <ShopContext.Provider value={contextValue}>
      {children}
    </ShopContext.Provider>
  );
};

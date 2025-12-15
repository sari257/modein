import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { ShopContext } from '../context/ShopContext';

const Navbar = () => {
  const context = useContext(ShopContext);
  
  // AQUÍ ESTÁ EL TRUCO: Buscamos 'cart' O 'cartItems' para que no falle nunca
  // Si el contexto es null (no cargó), usamos un array vacío []
  const productsInCart = context ? (context.cart || context.cartItems || []) : [];
  
  const [isOpen, setIsOpen] = useState(false);

  // Calcular total de elementos de forma segura
  const totalItems = productsInCart.reduce((total, item) => total + (item.quantity || 1), 0);

  return (
    <nav className="bg-white shadow-md fixed w-full z-50 top-0 h-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between items-center h-full">
          
          {/* LOGO (Usando URL de internet para evitar errores) */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <img 
                src="https://cdn-icons-png.flaticon.com/512/3159/3159066.png" 
                alt="Modein Logo" 
                className="h-10 w-auto object-contain" 
              />
              <span className="text-2xl font-bold text-gray-900 tracking-tight">Modein</span>
            </Link>
          </div>

          {/* Menú de Escritorio (PC) */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/" className="text-gray-700 hover:text-pink-600 font-medium text-lg transition-colors">Inicio</Link>
            <Link to="/catalogo" className="text-gray-700 hover:text-pink-600 font-medium text-lg transition-colors">Catálogo</Link>
            <Link to="/admin" className="text-gray-700 hover:text-pink-600 font-medium text-lg transition-colors">Admin</Link>
            
            {/* Icono del Carrito */}
            <Link to="/cart" className="relative text-gray-700 hover:text-pink-600 transition-colors">
              <ShoppingCart size={28} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>

          {/* Botón Menú Movil (Celular) */}
          <div className="md:hidden flex items-center">
            <Link to="/cart" className="relative text-gray-700 mr-4">
              <ShoppingCart size={24} />
               {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </Link>
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 hover:text-pink-600 focus:outline-none">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Menú Desplegable (Celular) */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
            <Link to="/" className="block px-3 py-4 text-gray-700 hover:text-pink-600 font-medium text-lg" onClick={() => setIsOpen(false)}>Inicio</Link>
            <Link to="/catalogo" className="block px-3 py-4 text-gray-700 hover:text-pink-600 font-medium text-lg" onClick={() => setIsOpen(false)}>Catálogo</Link>
            <Link to="/admin" className="block px-3 py-4 text-gray-700 hover:text-pink-600 font-medium text-lg" onClick={() => setIsOpen(false)}>Admin</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { products } from '../data/products'; // Importamos los productos con imágenes nuevas

const Catalog = () => {
  const { addToCart } = useContext(ShopContext);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Título Principal Centrado y Elegante */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Nuestro Catálogo</h1>
        <p className="text-gray-500 text-lg">Descubre las últimas tendencias y encuentra tu estilo único.</p>
        <div className="w-24 h-1 bg-pink-400 mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Grid de Productos Responsivo */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div 
            key={product.id} 
            className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden flex flex-col"
          >
            {/* Imagen del producto */}
            <div className="h-64 overflow-hidden relative group">
              <img 
                /* OJO: Aquí usamos images[0] porque Gemini CLI cambió la estructura a un array */
                src={product.images ? product.images[0] : product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* Información del producto (Todo Centrado) */}
            <div className="p-6 flex flex-col items-center flex-grow text-center">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{product.name}</h3>
              <p className="text-gray-500 text-sm mb-3 line-clamp-2">{product.description}</p>
              
              <div className="mt-auto flex flex-col items-center w-full">
                <p className="text-2xl font-bold text-pink-600 mb-4">${product.price}</p>
                
                {/* Botón Centrado y Estilizado */}
                <button 
                  onClick={() => addToCart(product.id)}
                  className="bg-black text-white px-6 py-2 rounded-full font-medium hover:bg-pink-500 transition-colors duration-300 w-full shadow-md active:scale-95"
                >
                  Agregar al Carrito
                </button>
                
                <p className="text-xs text-gray-400 mt-3">
                  Stock disponible: {product.stock}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Catalog;
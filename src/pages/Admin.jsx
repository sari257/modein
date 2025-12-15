import React from 'react';
import { useShop } from '../context/ShopContext';

const Admin = () => {
  const { products } = useShop();

  // Función para obtener el color de fondo según el stock
  const getStockHighlight = (stock) => {
    if (stock === 0) {
      return 'bg-red-200 dark:bg-red-900/50'; // Rojo fuerte para agotado
    }
    if (stock <= 5) {
      return 'bg-red-100 dark:bg-red-800/40'; // Rojo claro para muy bajo stock
    }
    if (stock <= 10) {
      return 'bg-yellow-100 dark:bg-yellow-700/40'; // Amarillo para bajo stock
    }
    return ''; // Sin resaltado
  };

  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold text-center text-gray-900 dark:text-white mb-10">
          Panel de Administración de Inventario
        </h1>

        <div className="overflow-x-auto relative shadow-md rounded-lg">
          <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-100 dark:bg-gray-700 dark:text-gray-300">
              <tr>
                <th scope="col" className="py-3 px-6">
                  Producto
                </th>
                <th scope="col" className="py-3 px-6">
                  Categoría
                </th>
                <th scope="col" className="py-3 px-6 text-center">
                  Precio
                </th>
                <th scope="col" className="py-3 px-6 text-center">
                  Stock Disponible
                </th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr
                  key={product.id}
                  className={`border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 ${getStockHighlight(product.stock)}`}
                >
                  <th scope="row" className="py-4 px-6 font-medium text-gray-900 dark:text-white whitespace-nowrap">
                    <div className="flex items-center space-x-4">
                      <img src={product.images[0]} alt={product.name} className="w-12 h-12 object-cover rounded-md"/>
                      <span>{product.name}</span>
                    </div>
                  </th>
                  <td className="py-4 px-6">
                    {product.category}
                  </td>
                  <td className="py-4 px-6 text-center">
                    ${product.price.toFixed(2)}
                  </td>
                  <td className="py-4 px-6 font-bold text-center">
                     <span className={`px-3 py-1 rounded-full text-sm ${
                       product.stock === 0 ? 'text-red-800 dark:text-red-200' : 
                       product.stock <= 5 ? 'text-red-700 dark:text-red-200' :
                       product.stock <= 10 ? 'text-yellow-800 dark:text-yellow-200' :
                       'text-gray-800 dark:text-gray-200'
                     }`}>
                       {product.stock}
                     </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {products.length === 0 && (
           <p className="text-center text-gray-500 mt-8">No hay productos para mostrar.</p>
        )}
      </div>
    </div>
  );
};

export default Admin;

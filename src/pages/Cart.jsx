import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { Plus, Minus, Trash2 } from 'lucide-react';

const Cart = () => {
  const { cart, removeFromCart, updateCartItemQuantity, getCartTotal, checkout } = useShop();

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center bg-white dark:bg-gray-900">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">Tu carrito está vacío</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-6">Parece que aún no has agregado productos. ¡Explora nuestro catálogo!</p>
        <Link 
          to="/catalog"
          className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
        >
          Ir al Catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold text-center text-gray-900 dark:text-white mb-10">
          Tu Carrito
        </h1>

        {/* Lista de Productos */}
        <div className="space-y-6 mb-10">
          {cart.map((item) => (
            <div key={item.id} className="flex flex-col md:flex-row items-center justify-between bg-gray-50 dark:bg-gray-800 p-4 rounded-lg shadow-sm">
              <div className="flex items-center mb-4 md:mb-0">
                <img src={item.images[0]} alt={item.name} className="w-20 h-20 object-cover rounded-md mr-6"/>
                <div>
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white">{item.name}</h2>
                  <p className="text-pink-500 font-semibold">${item.price.toFixed(2)}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                {/* Control de Cantidad */}
                <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-md">
                  <button onClick={() => updateCartItemQuantity(item.id, item.quantity - 1)} className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors rounded-l-md">
                    <Minus size={16} className="text-gray-700 dark:text-gray-300" />
                  </button>
                  <span className="px-4 text-gray-800 dark:text-gray-200 font-medium">{item.quantity}</span>
                  <button onClick={() => updateCartItemQuantity(item.id, item.quantity + 1)} className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors rounded-r-md">
                    <Plus size={16} className="text-gray-700 dark:text-gray-300" />
                  </button>
                </div>

                {/* Subtotal */}
                <p className="font-bold w-24 text-center text-gray-900 dark:text-white">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>

                {/* Botón de Eliminar */}
                <button onClick={() => removeFromCart(item.id)} className="p-2 text-red-500 hover:text-red-700 transition-colors">
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Resumen y Checkout */}
        <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow-sm text-right">
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            <span>Total: </span>
            <span className="text-pink-500">${getCartTotal()}</span>
          </div>
          <p className="text-gray-500 dark:text-gray-400 mt-1 mb-6">Impuestos y envío calculados al finalizar la compra.</p>
          <button
            onClick={checkout}
            className="w-full md:w-auto bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
          >
            Confirmar Compra
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;

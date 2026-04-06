import React, { useState } from 'react';
import { X, Trash2, CreditCard } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartModal = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, totalItems, totalPrice, clearCart } = useCart();
  const [isSimulating, setIsSimulating] = useState(false);

  if (!isOpen) return null;

  const handleCheckout = () => {
    setIsSimulating(true);
    setTimeout(() => {
      alert('¡Compra simulada con éxito! Gracias por usar CompraYa.');
      clearCart();
      setIsSimulating(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      ></div>

      {/* Sidebar Panel */}
      <div className="w-full max-w-md bg-white h-full shadow-2xl relative flex flex-col transform transition-transform duration-300 ease-in-out">
        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            Tu Carrito ({totalItems})
          </h2>
          <button onClick={onClose} className="p-2 text-gray-500 hover:text-gray-700 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {cart.length === 0 ? (
            <div className="text-center text-gray-500 mt-10">
              <ShoppingCart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <p>Tu carrito está vacío.</p>
              <button onClick={onClose} className="mt-4 text-brandBlue hover:underline">
                Ir de compras
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => {
                const currentPrice = item.precio?.descuento || item.precio?.base;
                return (
                  <div key={item._id} className="flex gap-4 p-3 border rounded-lg bg-gray-50 items-center">
                    <img 
                      src={item.imagenes?.[0] || 'https://via.placeholder.com/150'} 
                      alt={item.nombre} 
                      className="w-16 h-16 object-cover rounded" 
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm line-clamp-1">{item.nombre}</h4>
                      <div className="text-sm text-gray-500">Cant: {item.cantidad}</div>
                      <div className="font-bold text-brandBlue">${(currentPrice * item.cantidad).toFixed(2)}</div>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item._id)}
                      className="text-red-500 p-2 hover:bg-red-50 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-4 border-t bg-gray-50">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-600 font-medium">Total:</span>
              <span className="text-2xl font-bold text-gray-900">${totalPrice.toFixed(2)}</span>
            </div>
            <button 
              onClick={handleCheckout}
              disabled={isSimulating}
              className="w-full bg-brandOrange hover:bg-orange-600 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              {isSimulating ? 'Procesando...' : (
                <>
                  <CreditCard className="w-5 h-5" />
                  Simular Compra
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// Necesario importar el icono arriba o definirlo localmente, voy a usar el de CartModal.
import { ShoppingCart } from 'lucide-react';
export default CartModal

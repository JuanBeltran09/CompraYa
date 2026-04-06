import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import { useCart } from '../context/CartContext'

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()

  // Evitamos errores si no tiene imágenes o si viene incompleto
  const image = product.imagenes && product.imagenes.length > 0 
    ? product.imagenes[0] 
    : 'https://via.placeholder.com/400x300?text=Sin+Imagen'

  const hasDiscount = product.precio?.descuento && product.precio.descuento < product.precio.base;
  const currentPrice = hasDiscount ? product.precio.descuento : product.precio?.base;

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group">
      <div className="relative overflow-hidden aspect-video">
        <Link to={`/product/${product._id}`}>
          <img 
            src={image} 
            alt={product.nombre} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
        {hasDiscount && (
          <div className="absolute top-2 left-2 bg-brandOrange text-white text-xs font-bold px-2 py-1 rounded">
            OFERTA
          </div>
        )}
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex-grow">
          <p className="text-sm text-gray-500 mb-1 capitalize">{product.categoria?.split('/')[1] || product.categoria}</p>
          <Link to={`/product/${product._id}`}>
            <h3 className="font-bold text-gray-900 text-lg mb-2 line-clamp-2 hover:text-brandBlue transition-colors">
              {product.nombre}
            </h3>
          </Link>
        </div>
        
        <div className="mt-4 flex items-end justify-between">
          <div>
            {hasDiscount && (
              <p className="text-gray-400 text-sm line-through">
                ${product.precio.base.toFixed(2)}
              </p>
            )}
            <p className="text-2xl font-bold text-gray-900">
              ${currentPrice?.toFixed(2)}
            </p>
          </div>
          
          <button 
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            className="bg-brandBlue text-white p-2 rounded-full hover:bg-blue-800 transition-colors focus:ring focus:ring-blue-300"
            title="Agregar al Carrito"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard

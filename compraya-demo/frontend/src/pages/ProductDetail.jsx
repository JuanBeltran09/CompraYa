import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ShoppingCart, ArrowLeft, Check, ShieldCheck, Box } from 'lucide-react'
import { useCart } from '../context/CartContext'

const ProductDetail = () => {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)

  useEffect(() => {
    fetch(`http://localhost:5000/api/productos/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data)
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [id])

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-brandOrange"></div>
    </div>
  )

  if (!product) return (
    <div className="text-center py-20">
      <h2 className="text-2xl font-bold">Producto no encontrado</h2>
      <Link to="/catalog" className="text-brandBlue underline mt-4 inline-block">Volver al catálogo</Link>
    </div>
  )

  const hasDiscount = product.precio?.descuento && product.precio.descuento < product.precio.base;
  const currentPrice = hasDiscount ? product.precio.descuento : product.precio?.base;

  // Convertimos los "detalles" de MongoDB en un array iterable para la tabla dinámica.
  const detallesEntries = product.detalles ? Object.entries(product.detalles) : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <Link to="/catalog" className="inline-flex items-center text-sm text-gray-500 hover:text-brandBlue mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-1" /> Volver al catálogo
      </Link>
      
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden p-6 md:p-8">
        <div className="flex flex-col md:flex-row gap-10">
          
          {/* Imágenes */}
          <div className="w-full md:w-1/2 flex flex-col gap-4">
            <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden relative border border-gray-100">
              <img 
                src={product.imagenes[selectedImage] || 'https://via.placeholder.com/600'} 
                alt={product.nombre} 
                className="w-full h-full object-cover"
              />
              {hasDiscount && (
                <div className="absolute top-4 left-4 bg-brandOrange text-white px-3 py-1 rounded-full font-bold text-sm shadow">
                  Descuento Oferta
                </div>
              )}
            </div>
            
            {/* Carrusel Simple */}
            {product.imagenes && product.imagenes.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.imagenes.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border-2 ${selectedImage === idx ? 'border-brandBlue' : 'border-transparent'}`}
                  >
                    <img src={img} alt="Thumb" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info Principal */}
          <div className="w-full md:w-1/2 flex flex-col">
            <div className="mb-2">
              <span className="text-sm text-gray-500 uppercase tracking-widest font-semibold">{product.marca}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">{product.nombre}</h1>
            
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              {product.descripcion}
            </p>

            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 mb-8">
              <div className="flex items-end gap-4 mb-2">
                <span className="text-4xl font-bold text-gray-900">${currentPrice?.toFixed(2)}</span>
                {hasDiscount && (
                  <span className="text-lg text-gray-400 line-through mb-1">${product.precio.base.toFixed(2)}</span>
                )}
                <span className="text-sm font-medium text-green-600 mb-2 ml-2">Stock Disponible</span>
              </div>
              <p className="text-xs text-gray-500 mb-6">SKU: {product.sku}</p>

              <button 
                onClick={() => addToCart(product)}
                className="w-full bg-brandBlue hover:bg-blue-800 text-white py-4 rounded-xl font-bold text-lg flex justify-center items-center gap-3 transition-colors shadow-lg hover:shadow-blue-900/20"
              >
                <ShoppingCart className="w-6 h-6" />
                Agregar al carrito
              </button>
            </div>

            {/* Features (Mini) */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <ShieldCheck className="w-5 h-5 text-green-500" /> Garantía de fábrica
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Box className="w-5 h-5 text-brandOrange" /> Envío seguro
              </div>
            </div>

            {/* Detalles Flexibles (Esquema mixto de DB) */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2">Características Principales</h3>
              {detallesEntries.length > 0 ? (
                <div className="overflow-hidden border rounded-lg">
                  <table className="w-full text-sm text-left">
                    <tbody>
                      {detallesEntries.map(([key, val], idx) => (
                        <tr key={key} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          <th className="px-4 py-3 font-semibold text-gray-700 capitalize w-1/3 border-r">
                            {key.replace('_', ' ')}
                          </th>
                          <td className="px-4 py-3 text-gray-700">
                            {val.toString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-gray-500">No hay detalles técnicos adicionales.</p>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail

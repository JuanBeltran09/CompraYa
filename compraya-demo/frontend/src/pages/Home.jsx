import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Shield, Truck } from 'lucide-react'
import ProductCard from '../components/ProductCard'

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch random or featured products from our API
    fetch('http://localhost:5000/api/productos?limit=4')
      .then(res => res.json())
      .then(data => {
        // En una app real el backend devolvería destacados, aquí tomamos 4 al azar
        const shuffled = data.sort(() => 0.5 - Math.random());
        setFeaturedProducts(shuffled.slice(0, 4));
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching", err)
        setLoading(false)
      })
  }, [])

  return (
    <div className="flex flex-col">
      {/* Hero Banner */}
      <div className="relative bg-brandBlue text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000&auto=format&fit=crop" 
            alt="Fondo tecnológico" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-24 lg:py-32 flex flex-col items-start">
          <span className="inline-block py-1 px-3 rounded-full bg-brandOrange text-white text-sm font-bold mb-4">
            🔥 Las mejores ofertas del año
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 max-w-3xl">
            CompraYa - Tecnología <br className="hidden md:block"/> para Latinoamérica
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-2xl mb-10">
            Encuentra lo último en laptops, la mejor moda urbana y títulos literarios imprescindibles a precios inigualables.
          </p>
          <Link to="/catalog" className="bg-brandOrange hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg hover:-translate-y-1 transition-all flex items-center gap-2">
            Ver todo el catálogo
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Features Bar */}
      <div className="bg-white border-b py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-200">
          <div className="flex flex-col items-center pt-4 md:pt-0">
            <div className="bg-blue-50 p-3 rounded-full text-brandBlue mb-3">
              <Truck className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-gray-900">Envíos rápidos</h3>
            <p className="text-sm text-gray-500">A todo el país en 24h</p>
          </div>
          <div className="flex flex-col items-center pt-4 md:pt-0">
            <div className="bg-orange-50 p-3 rounded-full text-brandOrange mb-3">
              <Zap className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-gray-900">Precios bajos</h3>
            <p className="text-sm text-gray-500">Descuentos todos los días</p>
          </div>
          <div className="flex flex-col items-center pt-4 md:pt-0">
            <div className="bg-blue-50 p-3 rounded-full text-brandBlue mb-3">
              <Shield className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-gray-900">Compra segura</h3>
            <p className="text-sm text-gray-500">Transacciones protegidas</p>
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="flex justify-between items-end mb-8 border-b pb-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Productos Destacados</h2>
            <p className="text-gray-500 mt-2">Nuestra selección especial para ti</p>
          </div>
          <Link to="/catalog" className="text-brandBlue font-medium hover:underline hidden sm:block">
            Ver más →
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brandBlue"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
        <div className="mt-8 text-center sm:hidden">
           <Link to="/catalog" className="text-brandBlue font-bold hover:underline inline-block border border-brandBlue px-6 py-2 rounded-full">
            Ver todo el catálogo
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Home

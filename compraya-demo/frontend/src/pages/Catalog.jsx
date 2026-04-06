import React, { useState, useEffect, useMemo } from 'react'
import { Search, Filter, X } from 'lucide-react'
import ProductCard from '../components/ProductCard'

const Catalog = () => {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [brands, setBrands] = useState([])
  const [loading, setLoading] = useState(true)
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  // Estados de Filtros
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedBrand, setSelectedBrand] = useState('')
  const [priceRange, setPriceRange] = useState({ min: '', max: '' })

  // Cargar filtros iniciales
  useEffect(() => {
    Promise.all([
      fetch('http://localhost:5000/api/productos/categorias').then(r => r.json()),
      fetch('http://localhost:5000/api/productos/marcas').then(r => r.json())
    ]).then(([cats, bds]) => {
      setCategories(cats)
      setBrands(bds)
    }).catch(console.error)
  }, [])

  // Cargar productos cuando cambian los filtros
  useEffect(() => {
    setLoading(true);
    let params = new URLSearchParams()
    if (searchTerm) params.append('q', searchTerm)
    if (selectedCategory) params.append('categoria', selectedCategory)
    if (selectedBrand) params.append('marca', selectedBrand)
    if (priceRange.min) params.append('minPrice', priceRange.min)
    if (priceRange.max) params.append('maxPrice', priceRange.max)

    fetch(`http://localhost:5000/api/productos?${params.toString()}`)
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [searchTerm, selectedCategory, selectedBrand, priceRange])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Search Header */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8 pb-4 border-b">
        <h1 className="text-3xl font-bold text-gray-900">Catálogo de Productos</h1>
        
        <div className="w-full md:w-96 relative">
          <input 
            type="text" 
            placeholder="Buscar por nombre o SKU..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brandOrange focus:border-transparent transition-all shadow-sm"
          />
          <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
        </div>

        <button 
          onClick={() => setIsFilterOpen(!isFilterOpen)} 
          className="md:hidden flex items-center gap-2 bg-gray-100 px-4 py-2 rounded font-medium"
        >
          <Filter className="w-5 h-5"/> Filtros
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <div className={`w-full md:w-64 flex-shrink-0 ${isFilterOpen ? 'block' : 'hidden'} md:block bg-white p-5 rounded-xl shadow-sm border border-gray-100 h-fit`}>
          <div className="flex justify-between items-center mb-6 md:hidden">
            <h2 className="font-bold text-lg">Filtros</h2>
            <button onClick={() => setIsFilterOpen(false)}><X className="w-5 h-5"/></button>
          </div>

          {/* Categorias */}
          <div className="mb-6">
            <h3 className="font-bold text-gray-700 mb-3 uppercase text-xs tracking-wider">Categoría</h3>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm cursor-pointer hover:text-brandOrange">
                <input type="radio" name="cat" value="" checked={selectedCategory === ''} onChange={() => setSelectedCategory('')} className="text-brandOrange focus:ring-brandOrange"/> Todas
              </label>
              {categories.map(cat => (
                <label key={cat} className="flex items-center gap-2 text-sm cursor-pointer hover:text-brandOrange">
                  <input type="radio" name="cat" value={cat} checked={selectedCategory === cat} onChange={() => setSelectedCategory(cat)} className="text-brandOrange focus:ring-brandOrange"/>
                  <span className="capitalize">{cat.replace('/', ' - ')}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Marcas */}
          <div className="mb-6">
            <h3 className="font-bold text-gray-700 mb-3 uppercase text-xs tracking-wider">Marca</h3>
            <select 
              value={selectedBrand} 
              onChange={e => setSelectedBrand(e.target.value)}
              className="w-full border-gray-300 rounded-md shadow-sm focus:ring-brandOrange focus:border-brandOrange text-sm p-2 bg-gray-50 bg-white"
            >
              <option value="">Todas las marcas</option>
              {brands.map(brand => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </select>
          </div>

          {/* Precio Rango */}
          <div className="mb-6">
            <h3 className="font-bold text-gray-700 mb-3 uppercase text-xs tracking-wider">Precio USD</h3>
            <div className="flex items-center gap-2">
              <input 
                type="number" 
                placeholder="Mín" 
                value={priceRange.min}
                onChange={e => setPriceRange({...priceRange, min: e.target.value})}
                className="w-full border border-gray-300 rounded p-2 text-sm"
              />
              <span>-</span>
              <input 
                type="number" 
                placeholder="Máx" 
                value={priceRange.max}
                onChange={e => setPriceRange({...priceRange, max: e.target.value})}
                className="w-full border border-gray-300 rounded p-2 text-sm"
              />
            </div>
            <button 
              onClick={() => {
                setPriceRange({ min: '', max: '' })
                setSelectedBrand('')
                setSelectedCategory('')
                setSearchTerm('')
              }}
              className="w-full mt-4 text-sm text-red-500 hover:text-red-700 font-medium"
            >
              Limpiar filtros
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          {loading ? (
             <div className="flex justify-center items-center py-20">
             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brandBlue"></div>
           </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 rounded-xl border border-dashed">
              <h3 className="text-xl font-medium text-gray-500">No se encontraron productos</h3>
              <p className="text-gray-400 mt-2">Intenta ajustar los filtros o el término de búsqueda</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Catalog

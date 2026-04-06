const express = require('express');
const router = express.Router();
const Producto = require('../models/Producto');

// Obtener todas las categorías únicas disponibles (para el filtro)
router.get('/categorias', async (req, res) => {
  try {
    const categorias = await Producto.distinct('categoria');
    res.json(categorias);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Obtener todas las marcas únicas disponibles (para el filtro)
router.get('/marcas', async (req, res) => {
  try {
    const marcas = await Producto.distinct('marca');
    // remover nulos o indefinidos si aplica
    res.json(marcas.filter(Boolean));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Obtener productos (con búsqueda y filtros)
router.get('/', async (req, res) => {
  try {
    const { q, categoria, marca, minPrice, maxPrice } = req.query;
    
    // Construir query condicionada
    let query = { activo: true };

    // Si hay parámetros de búsqueda
    if (q) {
      query.$or = [
        { nombre: { $regex: q, $options: 'i' } },
        { descripcion: { $regex: q, $options: 'i' } },
        { sku: { $regex: q, $options: 'i' } }
      ];
    }

    if (categoria) {
      query.categoria = categoria;
    }

    if (marca) {
      query.marca = marca;
    }

    if (minPrice || maxPrice) {
      query['precio.descuento'] = {};
      if (minPrice) query['precio.descuento'].$gte = Number(minPrice);
      if (maxPrice) query['precio.descuento'].$lte = Number(maxPrice);
    }

    // Limitar temporal a unos pocos resultados para demo, si no todos
    const productos = await Producto.find(query);
    res.json(productos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Obtener producto por ID (o SKU si se prefiere)
router.get('/:id', async (req, res) => {
  try {
    const producto = await Producto.findById(req.params.id);
    if (!producto) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }
    res.json(producto);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

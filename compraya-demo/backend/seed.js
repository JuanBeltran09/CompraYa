const mongoose = require('mongoose');
require('dotenv').config();
const Producto = require('./models/Producto');

const laptops = Array.from({ length: 15 }).map((_, i) => ({
  sku: `TECH-LPT-00${i+1}`,
  tipo: 'laptop',
  categoria: 'tecnologia/laptops',
  nombre: `Laptop Pro ${i+1}`,
  marca: ['Asus', 'HP', 'Lenovo', 'Dell', 'Apple'][i % 5],
  descripcion: 'Potente laptop para trabajo y estudio',
  precio: {
    base: 1000 + (Math.random() * 500),
    descuento: 900 + (Math.random() * 500),
    moneda: 'USD'
  },
  detalles: {
    procesador: ['Intel Core i5', 'Intel Core i7', 'AMD Ryzen 5', 'AMD Ryzen 7', 'Apple M1'][i % 5],
    ram_gb: [8, 16, 32][i % 3],
    almacenamiento: ['256GB SSD', '512GB SSD', '1TB NVMe'][i % 3],
    pantalla: '15.6 pulgadas FHD'
  },
  imagenes: ['https://picsum.photos/id/1015/800/600'],
  activo: true
}));

const tshirts = Array.from({ length: 20 }).map((_, i) => ({
  sku: `FSH-TSH-00${i+1}`,
  tipo: 'camiseta',
  categoria: 'ropa/camisetas',
  nombre: `Camiseta Urbana ${i+1}`,
  marca: ['Nike', 'Adidas', 'Puma', 'Levis', 'Zara'][i % 5],
  descripcion: 'Camiseta de algodón 100% muy cómoda',
  precio: {
    base: 25 + (Math.random() * 10),
    descuento: i % 2 === 0 ? 20 : null,
    moneda: 'USD'
  },
  detalles: {
    talla: ['S', 'M', 'L', 'XL'][i % 4],
    color: ['Blanco', 'Negro', 'Azul', 'Gris'][i % 4],
    material: 'Algodón 100%'
  },
  imagenes: ['https://picsum.photos/id/1005/800/600'],
  activo: true
}));

const books = Array.from({ length: 15 }).map((_, i) => ({
  sku: `BKS-FIC-00${i+1}`,
  tipo: 'libro',
  categoria: 'libros/ficcion',
  nombre: `Libro de Ficción ${i+1}`,
  marca: 'Editorial Mundo',
  descripcion: 'Un emocionante viaje a través de mundos',
  precio: {
    base: 15 + (Math.random() * 5),
    descuento: null,
    moneda: 'USD'
  },
  detalles: {
    isbn: `978-3-16-148410-${i}`,
    autor: `Autor ${i+1}`,
    paginas: 200 + (Math.random() * 300)
  },
  imagenes: ['https://picsum.photos/id/201/800/600'],
  activo: true
}));

const seedData = [...laptops, ...tshirts, ...books];

async function runSeed() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/compraya');
    console.log('Conectado a la base de datos');
    
    await Producto.deleteMany({});
    console.log('Colección limpiada exitosamente');

    await Producto.insertMany(seedData);
    console.log(`Se insertaron ${seedData.length} productos con éxito`);

    process.exit(0);
  } catch (error) {
    console.error('Error al insertar data seed:', error);
    process.exit(1);
  }
}

runSeed();

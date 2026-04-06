require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const productosRoutes = require('./routes/productos');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Main Root
app.get('/', (req, res) => {
  res.send('API de CompraYa funcionando a la perfección.');
});

// Rutas
app.use('/api/productos', productosRoutes);

// Database Connection and Server Start
mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log('Conexión exitosa a la base de datos MongoDB.');
  app.listen(PORT, () => {
    console.log(`Servidor en ejecución en el puerto ${PORT}`);
  });
})
.catch((err) => {
  console.error('Error al conectar a MongoDB:', err.message);
  process.exit(1);
});

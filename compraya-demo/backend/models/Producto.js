const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const ProductoSchema = new Schema({
  sku: { 
    type: String, 
    required: true, 
    unique: true 
  },
  tipo: { 
    type: String, 
    required: true 
  },
  nombre: { 
    type: String, 
    required: true 
  },
  descripcion: { 
    type: String 
  },
  categoria: { 
    type: String, 
    required: true 
  },
  marca: { 
    type: String 
  },
  precio: {
    base: { type: Number, required: true },
    descuento: { type: Number },
    moneda: { type: String, default: 'USD' }
  },
  envio: {
    peso_kg: { type: Number },
    dimensiones: {
      alto: { type: Number },
      ancho: { type: Number },
      largo: { type: Number }
    }
  },
  detalles: {
    type: Schema.Types.Mixed,
    default: {}
  },
  imagenes: [{ type: String }],
  activo: { 
    type: Boolean, 
    required: true,
    default: true
  },
  created_at: { 
    type: Date, 
    default: Date.now 
  }
}, {
  // Configuración para permitir que 'detalles' flexibilice el esquema sin problemas
  strict: false,
  timestamps: { createdAt: 'created_at', updatedAt: false }
});

module.exports = mongoose.model('Producto', ProductoSchema);

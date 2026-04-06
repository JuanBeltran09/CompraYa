# CompraYa - Demo E-commerce

Proyecto completo de demostración para una tienda de e-commerce con un **modelo de datos flexible en MongoDB**.

## Arquitectura

- **Base de Datos:** MongoDB Atlas (Mongoose). Usa una colección `productos` donde el campo `detalles` es dinámico (permite soportar tallas, colores, RAM, autores, etc. en el mismo schema).
- **Backend:** Node.js, Express.js.
- **Frontend:** React 18, Vite, Tailwind CSS, Lucide Icons.

## Requisitos Previos
- Node.js v18+
- Un clúster de MongoDB Atlas (Connection String)

## Instalación y Configuración

### 1. Variables de Entorno

En la carpeta raíz del `backend`, crea un archivo `.env` basado en `.env.example`:

```bash
cd backend
# Crea un archivo .env
PORT=5000
MONGO_URI=mongodb+srv://<usuario>:<password>@cluster0.xxxxx.mongodb.net/compraya?retryWrites=true&w=majority
```

### 2. Poblar la Base de Datos (Seed)

Instala dependencias y corre el script de seed para inyectar los 50 productos de prueba (mezclando laptops, libros y camisetas con campos dinámicos):

```bash
cd backend
npm install
node seed.js
```
*Si fue exitoso, verás un mensaje "Se insertaron 50 productos con éxito"*.

### 3. Iniciar Backend

```bash
# Estando en la carpeta backend
node server.js
```

### 4. Iniciar Frontend

Abre otra terminal:

```bash
cd frontend
npm install --legacy-peer-deps
npm run dev
```

Se levantará el servidor en `http://localhost:5173/`. 
¡Ingresa y disfruta de la aplicación Mobile-First!

---
*Desarrollado para la sustentación o prueba de proyecto.*

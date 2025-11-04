# Café Artesano - Aplicación de Cafetería

Una aplicación monolítica completa para gestionar una cafetería con React + Vite + Tailwind en el frontend y Node.js + Express + PostgreSQL en el backend.

## Estructura del Proyecto

- **Frontend**: React con Vite, Tailwind CSS, shadcn/ui components
- **Backend**: Node.js, Express, PostgreSQL con Drizzle ORM
- **Autenticación**: JWT con bcrypt para hash de contraseñas
- **Roles**: Customer y Admin con middlewares de protección
- **Base de datos**: PostgreSQL con tablas para usuarios, productos, órdenes y orden items

## Características Principales

### Para Clientes
- Visualización de menú con productos categorizados (Café, Pastelería, Sándwiches)
- Sistema de carrito de compras con actualización de cantidad
- Creación de órdenes con confirmación
- Historial de órdenes personales
- Sistema de autenticación (registro/login)
- Modo oscuro/claro

### Para Administradores
- Dashboard con estadísticas de órdenes e ingresos
- Gestión completa de productos (CRUD)
- Gestión de órdenes con cambio de estados
- Panel lateral de navegación
- Vista de todas las órdenes del sistema

## Tecnologías Utilizadas

### Frontend
- React 18 con TypeScript
- Vite para bundling
- Tailwind CSS para estilos
- shadcn/ui components
- TanStack Query para manejo de datos
- Wouter para routing
- React Hook Form con Zod para validación

### Backend
- Node.js + Express
- PostgreSQL con Drizzle ORM
- JWT para autenticación
- bcrypt para hash de contraseñas
- Multer para carga de archivos (imágenes)
- cookie-parser para manejo de cookies

## Credenciales de Prueba

**Usuario Administrador:**
- Username: `admin`
- Password: `admin123`

## Rutas API

### Autenticación
- `POST /api/auth/register` - Registrar nuevo usuario
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/logout` - Cerrar sesión
- `GET /api/auth/me` - Obtener usuario actual

### Productos
- `GET /api/products` - Listar todos los productos
- `GET /api/products/:id` - Obtener un producto
- `POST /api/products` - Crear producto (Admin)
- `PUT /api/products/:id` - Actualizar producto (Admin)
- `DELETE /api/products/:id` - Eliminar producto (Admin)

### Órdenes
- `POST /api/orders` - Crear nueva orden (Autenticado)
- `GET /api/orders` - Obtener órdenes del usuario (Autenticado)
- `GET /api/orders/all` - Obtener todas las órdenes (Admin)
- `PATCH /api/orders/:id/status` - Actualizar estado de orden (Admin)

## Páginas

### Públicas
- `/` - Página de inicio con productos destacados
- `/menu` - Menú completo con filtros por categoría

### Autenticadas
- `/orders` - Historial de órdenes del usuario

### Administrador
- `/admin` - Dashboard con estadísticas
- `/admin/products` - Gestión de productos
- `/admin/orders` - Gestión de órdenes

## Base de Datos

### Tablas
- **users**: Usuarios con roles (customer/admin)
- **products**: Productos del menú
- **orders**: Órdenes de compra
- **order_items**: Items individuales de cada orden

## Desarrollo

La aplicación ya está configurada y lista para ejecutar. El servidor se inicia automáticamente en el puerto 5000 con:
```bash
npm run dev
```

## Comandos Útiles

- `npm run db:push` - Sincronizar esquema con base de datos
- `npx tsx server/seed.ts` - Poblar base de datos con datos iniciales
- `npm run build` - Construir para producción

## Características de Diseño

- Interfaz moderna y responsiva
- Tema claro/oscuro
- Diseño tipo café con colores cálidos (tonos tierra/café)
- Componentes reutilizables de shadcn/ui
- Animaciones sutiles y transiciones suaves
- Imágenes generadas con IA para productos

## Próximas Características

- Sistema de notificaciones en tiempo real con WebSockets
- Búsqueda y filtrado avanzado de productos
- Sistema de favoritos
- Dashboard con gráficos de estadísticas
- Sistema de cupones de descuento

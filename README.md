# proyectos-itla

Repositorio que reúne todos los proyectos, prácticas y asignaciones realizados durante mi carrera en el **Instituto Tecnológico de Las Américas (ITLA)** — Tecnología en Desarrollo de Software.

---

## Estructura

```
proyectos-itla/
├── programcion-web/      Programación Web — Full Stack (Luis Soto)
├── java-practice/        Ejercicios de Java
├── mineria-de-datos/     Minería de datos y ETL
└── carga-opiniones/      Carga de opiniones de clientes
```

---

## Programación Web — Full Stack

Curso donde se construyó una API REST desde cero, pasando por HTML/CSS, JavaScript, Vue 3 y finalmente una arquitectura MVC completa con autenticación JWT y MongoDB.

| Carpeta | Descripción | Tecnologías |
|---|---|---|
| [PRACTICA1](programcion-web/PRACTICA1) | Sitio estático — página sobre tema favorito | HTML, CSS |
| [PRACTICA2](programcion-web/PRACTICA2) | Rincón personal con Flexbox y Grid | HTML, CSS |
| [PRACTICA3](programcion-web/PRACTICA3) | Interactividad con JavaScript | HTML, CSS, JS |
| [PRACTICA4](programcion-web/PRACTICA4) | Formularios y validación | HTML, CSS, JS |
| [PRACTICA5](programcion-web/PRACTICA5) | Consumo de APIs externas con fetch | HTML, CSS, JS |
| [ASIGNACION3-VUE](programcion-web/ASIGNACION3-VUE) | Lista de la compra con Vue 3 + Vite + TypeScript | Vue 3, Vite, TS |
| [PRACTICA7](programcion-web/PRACTICA7) | API REST de productos con Express y MongoDB | Node.js, Express, Mongoose |
| [PRACTICA8](programcion-web/PRACTICA8) | API refactorizada a MVC + autenticación con JWT | Node.js, Express, Mongoose, JWT, bcryptjs |

---

## PRACTICA7 — API REST con MongoDB

API de productos conectada a MongoDB con Mongoose. Permite listar, crear, actualizar y eliminar productos.

### Rutas

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/productos` | Listar todos los productos |
| GET | `/productos/:id` | Obtener un producto por id |
| POST | `/productos` | Crear un producto |
| PUT | `/productos/:id` | Actualizar un producto |
| DELETE | `/productos/:id` | Eliminar un producto |

### Cómo correrla

```bash
cd programcion-web/PRACTICA7
npm install
# crea un archivo .env con:
# MONGODB_URI=tu_cadena_de_conexion
# PORT=3000
node app.js
```

---

## PRACTICA8 — Arquitectura MVC + JWT

La misma API de productos reorganizada con el patrón MVC (modelos, controladores, rutas y middlewares), con un sistema de usuarios que usa bcryptjs para encriptar contraseñas y JWT para proteger las rutas que modifican datos.

### Estructura del proyecto

```
PRACTICA8/
├── app.js                  Entrada: configura Express y conecta MongoDB
├── models/
│   ├── Producto.js         Schema de producto
│   └── Usuario.js          Schema de usuario (email único, password encriptado)
├── controllers/
│   ├── productoController.js  CRUD de productos
│   └── authController.js      Registro y login
├── routes/
│   ├── productoRoutes.js   Rutas de /productos
│   └── authRoutes.js       Rutas de /auth
└── middlewares/
    └── auth.js             Verifica el token JWT
```

### Rutas

| Método | Ruta | Descripción | Acceso |
|---|---|---|---|
| POST | `/auth/registro` | Registrar usuario | Público |
| POST | `/auth/login` | Login y recibir token JWT | Público |
| GET | `/productos` | Listar productos | Público |
| GET | `/productos/:id` | Obtener producto por id | Público |
| POST | `/productos` | Crear producto | Requiere token |
| PUT | `/productos/:id` | Actualizar producto | Requiere token |
| DELETE | `/productos/:id` | Eliminar producto | Requiere token |

### Cómo correrla

```bash
cd programcion-web/PRACTICA8
npm install bcryptjs jsonwebtoken dotenv express mongoose
# crea un archivo .env con:
# MONGODB_URI=tu_cadena_de_conexion
# PORT=3000
# JWT_SECRET=una_clave_larga_y_secreta
node app.js
```

### Uso del token

Después del login recibes un token. Para las rutas protegidas agrega este header:

```
Authorization: Bearer <token>
```

---

## ASIGNACION3-VUE — Lista de la compra con Vue 3

Aplicación frontend construida con Vue 3, Vite y TypeScript. Permite agregar y gestionar ítems de una lista de compras.

### Cómo correrla

```bash
cd programcion-web/ASIGNACION3-VUE
npm install
npm run dev
```

Abre la URL que muestra la terminal (normalmente `http://localhost:5173`).

---

## Autor

**Stephen Reynoso** · [@StephReynosoDev](https://github.com/StephReynosoDev) · ITLA — Tecnología en Desarrollo de Software

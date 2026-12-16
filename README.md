# MiniBlog API

**Repositorio GitHub:** [ProyectoM2_JozamiMariaSol](https://github.com/soljozami7/ProyectoM2_JozamiMariaSol)

API REST desarrollada con Node.js, Express y PostgreSQL para gestionar autores y publicaciones de un blog.

Permite realizar operaciones CRUD (crear, consultar, actualizar y eliminar) sobre autores y publicaciones, manteniendo una relación entre ambas entidades mediante una clave foránea.

Proyecto desarrollado como parte del módulo 2 de Soy Henry.

## URL de la API

**URL Base:** Pendiente de despliegue en Railway.

Una vez realizado el despliegue, se agregará aquí la URL pública de la API.

## Tecnologías utilizadas

- **Backend:** Node.js y Express.
- **Base de datos:** PostgreSQL.
- **Cliente de base de datos:** pg (node-postgres).
- **Validación:** Zod.
- **Documentación:** OpenAPI 3.0 y Swagger UI.
- **Pruebas:** Vitest y Supertest.
- **Seguridad:** Helmet, CORS y Express Rate Limit.
- **Despliegue:** Railway.

## Endpoints disponibles

Todas las rutas se encuentran disponibles directamente desde la URL base, sin prefijo `/api`.

### Authors (Autores)

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/authors` | Obtener todos los autores |
| GET | `/authors/:id` | Obtener un autor por ID |
| POST | `/authors` | Crear un autor |
| PUT | `/authors/:id` | Actualizar un autor |
| DELETE | `/authors/:id` | Eliminar un autor |

### Posts (Publicaciones)

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/posts` | Obtener todas las publicaciones |
| GET | `/posts/:id` | Obtener una publicación por ID |
| GET | `/posts/author/:author_id` | Obtener publicaciones de un autor |
| POST | `/posts` | Crear una publicación |
| PUT | `/posts/:id` | Actualizar una publicación |
| DELETE | `/posts/:id` | Eliminar una publicación |

## Ejemplos de uso

Los siguientes ejemplos muestran cómo consumir la API mediante comandos `curl`.

Para ejecutarlos contra la API local, se utiliza `http://localhost:3000`. Una vez desplegada, se podrá reemplazar por la URL pública de Railway.

### Obtener todos los autores

```bash
curl http://localhost:3000/authors
```

### Obtener un autor por ID

```bash
curl http://localhost:3000/authors/1
```

### Crear un autor

```bash
curl -X POST http://localhost:3000/authors \
-H "Content-Type: application/json" \
-d '{
  "name": "María Rodríguez",
  "email": "maria@example.com",
  "bio": "Desarrolladora de software"
}'
```

### Actualizar un autor

```bash
curl -X PUT http://localhost:3000/authors/1 \
-H "Content-Type: application/json" \
-d '{
  "name": "María Rodríguez",
  "email": "maria@example.com",
  "bio": "Desarrolladora especializada en APIs REST"
}'
```

### Eliminar un autor

```bash
curl -X DELETE http://localhost:3000/authors/1
```

La respuesta exitosa es el código HTTP `204 No Content`.

### Obtener todas las publicaciones

```bash
curl http://localhost:3000/posts
```

### Obtener una publicación por ID

```bash
curl http://localhost:3000/posts/1
```

### Obtener publicaciones de un autor

```bash
curl http://localhost:3000/posts/author/1
```

### Crear una publicación

```bash
curl -X POST http://localhost:3000/posts \
-H "Content-Type: application/json" \
-d '{
  "title": "Introducción a PostgreSQL",
  "content": "PostgreSQL es un sistema de gestión de bases de datos relacional.",
  "author_id": 1,
  "published": true
}'
```

### Actualizar una publicación

```bash
curl -X PUT http://localhost:3000/posts/1 \
-H "Content-Type: application/json" \
-d '{
  "title": "Introducción a PostgreSQL",
  "content": "Contenido actualizado sobre bases de datos relacionales.",
  "author_id": 1,
  "published": true
}'
```

### Eliminar una publicación

```bash
curl -X DELETE http://localhost:3000/posts/1
```

La respuesta exitosa es el código HTTP `204 No Content`.

**Importante:** los IDs utilizados en estos ejemplos son ilustrativos. Para probar las operaciones de actualización y eliminación, primero verificá que el recurso exista en tu base de datos.

## Documentación interactiva

La documentación completa de la API está desarrollada con OpenAPI 3.0 y Swagger UI.

Permite consultar los endpoints, conocer los parámetros y esquemas de datos, visualizar las respuestas y probar las operaciones directamente desde el navegador.

**Documentación local:**

http://localhost:3000/api-docs

**Archivo OpenAPI:**

`docs/openapi.yaml`

Una vez realizado el despliegue, se agregará también el enlace público a Swagger UI.

## Instalación y ejecución local

### Requisitos previos

- Node.js.
- npm.
- PostgreSQL.

### 1. Clonar el repositorio

```bash
git clone https://github.com/soljozami7/ProyectoM2_JozamiMariaSol.git
```

### 2. Ingresar a la carpeta del proyecto

```bash
cd ProyectoM2_JozamiMariaSol
```

### 3. Instalar las dependencias

```bash
npm install
```

### 4. Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto, tomando como referencia `.env.example`.

```env
DATABASE_URL=postgresql://USUARIO:CONTRASEÑA@localhost:5432/blog_db
PORT=3000
```

Reemplazar los valores de usuario y contraseña por las credenciales de PostgreSQL de cada entorno.

### 5. Crear la base de datos

Crear una base de datos PostgreSQL llamada `blog_db`.

### 6. Ejecutar los scripts SQL

Ejecutar el script de creación de tablas:

```bash
psql -U postgres -d blog_db -f src/db/setup.sql
```

Ejecutar el script de datos iniciales:

```bash
psql -U postgres -d blog_db -f src/db/seed.sql
```

### 7. Iniciar el servidor

Modo desarrollo:

```bash
npm run dev
```

Modo producción:

```bash
npm start
```

La API estará disponible localmente en:

`http://localhost:3000`

## Pruebas

El proyecto utiliza Vitest y Supertest para realizar pruebas automatizadas.

Para ejecutar las pruebas:

```bash
npm test
```

## Seguridad y validaciones

La API incorpora:

- Validación de datos de entrada mediante Zod.

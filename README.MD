# API de Gestión de Tickets (Help Desk)

Este proyecto es una API REST desarrollada con **Node.js**, **TypeScript**, **TypeORM** y **PostgreSQL** para la gestión de tickets de soporte, usuarios, perfiles y permisos.

## 🚀 Requisitos Previos

Asegúrate de tener instalado lo siguiente en tu máquina:

*   **Node.js** (versión 18 o superior recomendada)
*   **PostgresSQL** (Servidor de base de datos)
*   **npm** (Gestor de paquetes de Node)

---

## 🛠️ Configuración del Entorno de Desarrollo

Sigue estos pasos para levantar el proyecto localmente:

### 1. Clonar e instalar dependencias
Clona el repositorio en tu máquina local y luego instala las librerías necesarias:

```bash
git clone <url-del-repositorio>
cd api-tickets
npm install
```

### 2. Configuración de la Base de Datos
Debes crear la base de datos en PostgreSQL. Puedes usar **pgAdmin** o la terminal (**psql**):

```sql
CREATE DATABASE tickets_db;
```

> **Nota:** El proyecto usa `synchronize: true` en el `data-source.ts`, por lo que las tablas se crearán automáticamente al iniciar el servidor por primera vez.

### 3. Variables de Entorno
Crea un archivo llamado `.env` en la raíz del proyecto (puedes guiarte de `.env.example`) y configura tus credenciales:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=tu_usuario_postgres
DB_PASSWORD=tu_contraseña_postgres
DB_DATABASE=tickets_db
JWT_SECRET=clave_secreta_super_segura
```

### 4. Iniciar el Servidor
Para levantar el servidor en modo desarrollo con recarga automática (**nodemon**):

```bash
npm run dev
```

El servidor estará escuchando por defecto en: `http://localhost:3000`

---

## 🧪 Ejecución de Pruebas (Tests)

El proyecto cuenta con un suite de pruebas unitarias y de integración utilizando **Jest**.

### Ejecutar todos los tests
Para correr las pruebas y verificar que la lógica de negocio funcione correctamente:

```bash
npm run test
```

### Reporte de Cobertura (Coverage)
Si deseas ver el reporte detallado de qué líneas de código están cubiertas por los tests, Jest generará una carpeta `coverage/` y mostrará un resumen en la consola al ejecutar el comando de test.

---

## 📂 Estructura del Proyecto

*   `src/services`: Contiene la lógica de negocio (con comentarios detallados de las decisiones tomadas).
*   `src/entities`: Definición de modelos de datos (TypeORM).
*   `src/repositories`: Capa de acceso a datos.
*   `src/controllers`: Manejo de peticiones HTTP.
*   `src/validators`: Esquemas de validación de entrada con **Zod**.
*   `test/`: Archivos de prueba organizados por servicio.

---

## 📝 Documentación Adicional
Puedes encontrar el contrato de la API para el equipo de Frontend en el archivo:
`API_MOCKS_CONTRACT.md`

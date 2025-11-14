# Actividad: Desarrollo de Frontend para Aplicación de Gestión de Salud

## Descripción de la Actividad

El objetivo de esta actividad es que cada estudiante cree un frontend que se conecte con el backend proporcionado en este proyecto. Los estudiantes tendrán la libertad de crear su propio diseño y elegir la tecnología que prefieran, aunque se recomienda el uso de React (ya sea con Vite o Next.js).

## Instrucciones

1. **Tecnología**: Puedes usar la tecnología que desees para el frontend, pero se recomienda:
   - React con Vite
   - Next.js
   - Cualquier framework moderno de JavaScript/TypeScript

2. **Diseño**: Tienes libertad creativa para diseñar la interfaz de usuario. Considera buenas prácticas de UX/UI.

3. **Conexión con Backend**: Tu frontend debe conectarse con el backend proporcionado. Asegúrate de entender las rutas de la API disponibles.

4. **Funcionalidades**: Implementa al menos las siguientes funcionalidades:
   - Registro e inicio de sesión de usuarios
   - Visualización de datos desde el backend
   - Interacción con al menos 2 endpoints del backend

## Evaluación

Se evaluará:
- Calidad del código
- Diseño y usabilidad
- Correcta integración con el backend (si se presentan errores, dar explicaiones del porqué falla)
- Creatividad en el diseño
- Cumplimiento de las funcionalidades requeridas

---

# Información del Proyecto Backend

## Descripción

Este proyecto es una aplicación de gestión para una Institución Prestadora de Servicios de Salud (IPS). Proporciona un backend para gestionar pacientes, especialistas, citas médicas, historias clínicas y otras funcionalidades relacionadas con la atención médica.

## Tecnologías

- **Lenguaje**: TypeScript
- **Runtime**: Node.js (con npm)
- **Framework Web**: Express.js
- **Base de Datos**: Prisma ORM
- **Autenticación**: JSON Web Tokens (JWT)
- **Variables de Entorno**: dotenv
- **Validación**: Zod
- **Email**: Nodemailer
- **Cifrado de Contraseñas**: bcrypt

## Dependencias Principales

### Dependencias de Producción
- `@prisma/client`: Cliente de Prisma para interacción con la base de datos
- `bcrypt` / `bcryptjs`: Para el hashing de contraseñas
- `cors`: Para manejar CORS
- `dotenv`: Para variables de entorno
- `express`: Framework web
- `jsonwebtoken`: Para autenticación JWT
- `multer`: Para manejo de archivos
- `nodemailer`: Para envío de correos
- `zod`: Para validación de esquemas
- `@types/*`: Tipos de TypeScript para las bibliotecas

### Dependencias de Desarrollo
- `@types/bun`: Tipos para Bun
- `prisma`: ORM
- `ts-node`: Ejecución de TypeScript
- `tsx`: Ejecución de TypeScript con Bun

## Estructura del Backend

El backend está organizado en módulos por funcionalidad:
- **Usuario**: Gestión de usuarios, verificación de email, historias clínicas
- **Administrador**: Gestión de especialistas, especialidades, pacientes y estadísticas
- **Especialista**: Gestión de citas, configuraciones y dashboard

## Rutas API Disponibles

### Rutas de Usuarios
- `/api/register` - Registro de usuarios
- `/api/login` - Inicio de sesión
- `/api/clinical-history` - Historias clínicas
- `/api/doctor-appointment` - Citas médicas
- `/api/questionnaire` - Cuestionarios de síntomas

### Rutas de Administrador
- `/admin/auth` - Autenticación de administradores
- `/admin/profesional` - Gestión de profesionales
- `/admin/specialty` - Gestión de especialidades
- `/admin/patient` - Gestión de pacientes
- `/admin/stats` - Estadísticas
- `/admin/specialist-requests` - Solicitudes de especialistas

### Rutas de Especialista
- `/specialist/auth` - Autenticación de especialistas
- `/specialist/appointments` - Gestión de citas
- `/specialist/dashboard` - Dashboard del especialista
- `/specialist/settings` - Configuraciones del especialista

## Instalación y Ejecución

### Requisitos
- Node.js (versión 18 o superior)
- npm

### Instalación de Dependencias
```bash
cd T_IPS-ProduccionFinal/Backend
npm install
npx prisma generate
```

### Configuración de Base de Datos
```bash
# Migrar base de datos
npx prisma migrate dev

# O alternativamente
npx prisma db push

# Sembrar datos iniciales
npx prisma db seed
```

### Iniciar el Servidor
```bash
# Modo desarrollo (con observación de cambios)
npm run dev

# O directamente
npm run start
```

El servidor se ejecutará en `http://localhost:3000`

## Variables de Entorno

Crea un archivo `.env` basado en `.env.example` y configura las siguientes variables:
- `DATABASE_URL`: URL de conexión a la base de datos
- `JWT_SECRET`: Clave secreta para JWT
- `EMAIL_USER` y `EMAIL_PASS`: Credenciales para el envío de correos
- `FRONTEND_URL`: URL del frontend (para CORS)

## Testing de Conexión

Puedes verificar que el backend esté funcionando correctamente visitando:
- `http://localhost:3000/` - Mensaje de confirmación
- `http://localhost:3000/ping` - Conexión con la base de datos
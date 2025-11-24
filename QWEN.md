# Archivo de Contexto Qwen Code

## Resumen del Proyecto

Esta es una aplicación de gestión para una Institución Prestadora de Servicios de Salud (IPS), que consta de una aplicación full-stack con una API backend y un frontend separado. El proyecto permite a los estudiantes crear su propio frontend que se conecta al backend proporcionado para gestionar pacientes, especialistas, citas médicas y historias clínicas.

**Estructura del Proyecto:**
- `T_IPS-ProduccionFinal/Backend` - Backend con TypeScript/Express.js y Prisma ORM
- `T_IPS-ProduccionFinal/Frontend` - Proyecto frontend (tarea del estudiante implementarlo)

## Arquitectura del Backend

### Tecnologías Usadas
- **Lenguaje**: TypeScript
- **Runtime**: Bun (con compatibilidad con Node.js)
- **Framework**: Express.js
- **Base de Datos**: PostgreSQL con Prisma ORM
- **Autenticación**: JWT (JSON Web Tokens)
- **Validación**: Zod
- **Correo Electrónico**: Nodemailer
- **Hash de Contraseñas**: bcrypt

### Estructura del Proyecto
- `/src` - Código fuente principal
  - `/user` - Módulos relacionados con usuarios (registro, inicio de sesión, historias clínicas)
  - `/admin` - Módulos de administrador (especialistas, especialidades, pacientes, estadísticas)
  - `/specialist` - Módulos de especialista (citas, panel de control, configuraciones)
  - `/shared` - Utilidades y middleware compartidos

### Características Principales
1. **Gestión de Usuarios**: Registro, inicio de sesión, verificación de correo electrónico
2. **Historia Clínica**: Registros médicos de pacientes
3. **Citas Médicas**: Programación de citas médicas
4. **Cuestionarios**: Cuestionarios de síntomas
5. **Panel de Administración**: Gestionar especialistas, especialidades, pacientes y estadísticas
6. **Portal del Especialista**: Gestión de citas, panel de control, configuraciones

### Puntos Finales de la API

**Rutas de Usuario:**
- `GET /` - Verificación de salud
- `GET /ping` - Verificación de conectividad a la base de datos
- `POST /api/register` - Registro de usuario
- `POST /api/login` - Inicio de sesión de usuario
- `GET/POST/PUT/DELETE /api/clinical-history` - Gestión de historia clínica
- `GET/POST /api/doctor-appointment` - Gestión de citas médicas
- `GET/POST /api/questionnaire` - Gestión de cuestionarios de síntomas

**Rutas de Administrador:**
- `POST /admin/auth` - Autenticación de administrador
- `GET/POST/PUT/DELETE /admin/profesional` - Gestión de profesionales
- `GET/POST/PUT/DELETE /admin/specialty` - Gestión de especialidades
- `GET/POST/PUT/DELETE /admin/patient` - Gestión de pacientes
- `GET /admin/stats` - Estadísticas
- `GET/POST/PUT/DELETE /admin/specialist-requests` - Solicitudes de especialistas
- `GET/POST /admin/activity` - Gestión de actividades

**Rutas de Especialista:**
- `POST /specialist/auth` - Autenticación de especialista
- `GET/POST/PUT/DELETE /specialist/appointments` - Gestión de citas
- `GET /specialist/dashboard` - Panel de control
- `GET/POST /specialist/settings` - Gestión de configuraciones
- `GET/POST /specialist/calendar` - Gestión de calendario

## Compilación y Ejecución

### Configuración del Backend
```bash
cd T_IPS-ProduccionFinal/Backend
```

1. **Instalar dependencias**:
```bash
bun install
# o
npm install
```

2. **Configuración de Prisma**:
```bash
# Generar cliente de Prisma
npx prisma generate

# Ejecutar migraciones de base de datos
npx prisma migrate dev

# O configuración alternativa de base de datos
npx prisma db push

# Sembrar datos iniciales
npx prisma db seed
```

3. **Variables de entorno**:
Crear archivo `.env` basado en `.env.example`:
```bash
cp ../.env.example .env
# Editar .env con su configuración específica
```

4. **Ejecutar el servidor**:
```bash
# Modo desarrollo (con vigilancia de archivos)
bun run dev
# o
npm run dev

# Compilación y ejecución en producción
bun run build
bun run start
# o
npm run build
npm run start
```

### Configuración del Frontend
El frontend queda para que los estudiantes lo implementen, con la recomendación de usar React (Vite o Next.js).

## Convenciones de Desarrollo

### Estilo de Código
- TypeScript con modo estricto habilitado
- ESLint y Prettier (configuraciones probablemente en package.json)
- Arquitectura modular con principios de diseño basado en dominios
- Rutas API organizadas por funcionalidad (usuario, administrador, especialista)

### Pautas de Prueba
- TODO: Agregar información sobre marcos de prueba y prácticas una vez se localicen los archivos de prueba

### Esquema de Base de Datos
- TODO: Documentar el esquema de base de datos una vez se examine en detalle el archivo de esquema de Prisma

### Configuración de Entorno
- Las variables de entorno críticas deben configurarse en el archivo `.env`
- URL de base de datos, secretos JWT, credenciales de correo electrónico y URLs de frontend deben establecerse
- Soporte para Docker incluido con configuración de construcción multi-etapa optimizada

## Consideraciones Especiales

1. **Seguridad**: Usa JWT para autenticación, bcrypt para hash de contraseñas
2. **CORS**: Configurado para manejar solicitudes de múltiples orígenes
3. **Docker**: Soporte completo para Docker con construcciones multi-etapa optimizadas
4. **Controles de Salud**: Puntos finales integrados para verificación de estado
5. **Manejo de Errores**: Middleware centralizado para manejo de errores
6. **Migraciones de Base de Datos**: Sistema de migración basado en Prisma

## Contexto del Proyecto

Este proyecto fue creado para una actividad académica donde los estudiantes implementan su propio frontend que se conecta al backend proporcionado. El backend proporciona funcionalidades completas para gestionar una institución de salud con diferentes tipos de usuarios (pacientes, especialistas, administradores) y sus respectivas características.